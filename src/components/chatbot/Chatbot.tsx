import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Brain, Sparkles, Bot as BotIcon, MessageSquare, PlusCircle, BarChart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { mlModel } from "./ChatbotUtils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  confidence?: number;
  intent?: string;
}

interface ConversationContext {
  recentIntents: string[];
  topics: string[];
  sentimentScore: number;
  currentFocus?: string;
  conversationHistory: string[];
  entityRecognition: Record<string, string[]>;
}

// Sample knowledge base for the enhanced chatbot
const knowledgeBase = {
  inventory: {
    electronics: ["smartphones", "laptops", "tablets", "accessories", "audio devices", "cameras"],
    clothing: ["traditional wear", "casual wear", "formal wear", "accessories", "footwear"],
    home_decor: ["lighting", "wall art", "furniture", "kitchenware", "textiles"],
    beauty: ["skincare", "makeup", "haircare", "fragrances", "tools"],
    food: ["groceries", "spices", "sweets", "beverages", "snacks"]
  },
  festivals: {
    diwali: {
      date: "November 12, 2025",
      popular_items: ["lights", "decorations", "sweets", "traditional clothing", "gift sets"],
      sales_impact: "+86%"
    },
    holi: {
      date: "March 14, 2025",
      popular_items: ["colors", "water guns", "white clothing", "sweets"],
      sales_impact: "+42%"
    },
    raksha_bandhan: {
      date: "August 19, 2025",
      popular_items: ["rakhis", "sweets", "gift sets"],
      sales_impact: "+38%"
    }
  },
  sales: {
    trending_categories: ["festive wear", "home decor", "electronics"],
    declining_categories: ["winter clothing", "office supplies", "sports equipment"],
    forecasted_growth: "+24% in festive wear",
    recommended_actions: ["increase festive stock by 30%", "reorder electronics in 3 weeks", "discount winter inventory"]
  }
};

// Enhanced sample responses for specific intents
const enhancedResponses = {
  greeting: [
    "Hello! I'm your BharatStock AI Assistant. How can I help you today?",
    "Namaste! I'm your inventory management assistant. What information do you need?",
    "Welcome to BharatStock! I'm here to assist with inventory, sales forecasts, and market trends."
  ],
  inventory_query: [
    "Based on our ML analysis, we currently have {count} items in the {category} category. Would you like to see the breakdown by subcategories?",
    "Our inventory system shows {count} products in {category}. Is there a specific subcategory you're interested in?",
    "I've analyzed our inventory data. We have {count} {category} items in stock. Do you need reordering recommendations?"
  ],
  sales_forecast: [
    "Our ML models predict a {growth}% growth in {category} sales over the next {time_period}. Would you like to see the detailed forecast?",
    "Based on historical data and current market trends, we expect {growth}% growth in {category} during the next {time_period}. Should I show you the comparison with last year?"
  ],
  festival_impact: [
    "Our analysis shows that {festival} will likely increase sales by {impact}%. The most popular categories will be {categories}. Would you like me to suggest inventory adjustments?",
    "For the upcoming {festival} (on {date}), we predict a {impact}% increase in overall sales. Should I prepare a focused marketing strategy for you?"
  ],
  product_recommendation: [
    "Based on current trends and your inventory levels, I'd recommend focusing on {products}. These items are projected to have the highest demand and profit margins.",
    "My analysis suggests prioritizing {products} for the upcoming season. These products align with both market trends and your current stock levels."
  ],
  help: [
    "I can help with inventory management, sales forecasts, product recommendations, festival impact analysis, and market trends. What would you like to know about?",
    "I'm your AI assistant for BharatStock. I can provide insights on inventory levels, recommend products, analyze sales data, and forecast trends. How can I assist you today?"
  ]
};

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your BharatStock AI Assistant powered by ML. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
      confidence: 1.0,
      intent: "greeting"
    },
  ]);
  
  const [conversations, setConversations] = useState<{id: number, name: string, messages: Message[]}[]>([
    {id: 1, name: "New Conversation", messages: [
      {
        id: 1,
        text: "Hello! I'm your BharatStock AI Assistant powered by ML. How can I help you today?",
        sender: "bot",
        timestamp: new Date(),
        confidence: 1.0,
        intent: "greeting"
      },
    ]}
  ]);
  
  const [activeConversation, setActiveConversation] = useState<number>(1);
  const [inputMessage, setInputMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [conversationContext, setConversationContext] = useState<ConversationContext>({
    recentIntents: ["greeting"],
    topics: [],
    sentimentScore: 0.5,
    conversationHistory: [],
    entityRecognition: {
      products: [],
      categories: [],
      dates: [],
      locations: []
    }
  });
  
  const [activeTab, setActiveTab] = useState<string>("chat");
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const { toast } = useToast();
  
  // Auto-scroll to bottom when new messages arrive
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Update conversation context when messages change
  useEffect(() => {
    if (messages.length > 1) {
      // Extract recent intents (last 5 bot messages with intents)
      const recentIntents = messages
        .filter(msg => msg.sender === "bot" && msg.intent)
        .slice(-5)
        .map(msg => msg.intent as string);
      
      // Extract topics based on keywords in recent messages
      const allMessageText = messages.slice(-10).map(msg => msg.text).join(" ");
      
      // Fix the function call by adding the two required additional parameters:
      // - A relevance threshold (e.g., 0.3) 
      // - Maximum number of keywords to extract (e.g., 10)
      const extractedKeywords = mlModel.extractKeywords(allMessageText, 0.3, 10);
      
      // Enhanced keyword extraction with better weighting
      const topics = extractedKeywords
        .filter(k => k.relevance > 0.6)
        .slice(0, 5)
        .map(k => k.keyword);
      
      // Extract conversation history for context
      const conversationHistory = messages
        .slice(-8)
        .map(msg => `${msg.sender}: ${msg.text}`)
      
      // Enhanced entity recognition
      const entityRecognition = analyzeEntities(messages.slice(-5));
      
      // Calculate sentiment score based on recent messages
      const sentimentScore = calculateSentiment(messages.slice(-5));
      
      // Update conversation context
      setConversationContext(prev => ({
        ...prev,
        recentIntents,
        topics,
        conversationHistory,
        entityRecognition,
        sentimentScore,
        currentFocus: recentIntents[recentIntents.length - 1],
      }));
    }
  }, [messages]);

  // Fix this function to properly provide 2-3 arguments as required
  const calculateSentiment = (recentMessages: Message[]): number => {
    // Simplified sentiment calculation
    const userMessages = recentMessages.filter(msg => msg.sender === "user");
    
    if (userMessages.length === 0) return 0.5;
    
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'love', 'like', 'thanks', 'helpful', 'appreciate'];
    const negativeWords = ['bad', 'poor', 'terrible', 'hate', 'dislike', 'not', 'cannot', "can't", 'problem', 'issue', 'wrong'];
    
    let positiveScore = 0;
    let negativeScore = 0;
    
    const allText = userMessages.map(msg => msg.text.toLowerCase()).join(" ");
    
    positiveWords.forEach(word => {
      if (allText.includes(word)) positiveScore++;
    });
    
    negativeWords.forEach(word => {
      if (allText.includes(word)) negativeScore++;
    });
    
    if (positiveScore === 0 && negativeScore === 0) return 0.5;
    
    return 0.5 + ((positiveScore - negativeScore) / (positiveScore + negativeScore)) * 0.5;
  };
  
  const analyzeEntities = (recentMessages: Message[]) => {
    const entities: Record<string, string[]> = {
      products: [],
      categories: [],
      dates: [],
      locations: []
    };
    
    // Extract product categories
    const categoryKeywords = [
      ...knowledgeBase.inventory.electronics,
      ...knowledgeBase.inventory.clothing,
      ...knowledgeBase.inventory.home_decor,
      ...knowledgeBase.inventory.beauty,
      ...knowledgeBase.inventory.food,
      'electronics', 'clothing', 'home decor', 'beauty', 'food'
    ];
    
    // Extract products and categories from messages
    recentMessages.forEach(msg => {
      const text = msg.text.toLowerCase();
      
      // Check for categories
      categoryKeywords.forEach(category => {
        if (text.includes(category.toLowerCase()) && !entities.categories.includes(category)) {
          entities.categories.push(category);
        }
      });
      
      // Simple date extraction (could be enhanced with regex)
      if (text.includes('january') || text.includes('february') || text.includes('march') || 
          text.includes('april') || text.includes('may') || text.includes('june') ||
          text.includes('july') || text.includes('august') || text.includes('september') ||
          text.includes('october') || text.includes('november') || text.includes('december')) {
        const words = text.split(' ');
        for (let i = 0; i < words.length; i++) {
          if (['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september',
               'october', 'november', 'december'].includes(words[i])) {
            if (i+1 < words.length && !isNaN(Number(words[i+1]))) {
              entities.dates.push(`${words[i]} ${words[i+1]}`);
            } else {
              entities.dates.push(words[i]);
            }
          }
        }
      }
    });
    
    return entities;
  };

  const generateSmartResponse = (userInput: string, context: ConversationContext): {text: string, intent: string, confidence: number} => {
    // First, determine the intent using ML model
    const { intent, confidence } = mlModel.classifyIntent(userInput);
    
    // Process the response based on intent
    let responseText = "";
    
    switch (intent) {
      case "greeting":
        responseText = enhancedResponses.greeting[Math.floor(Math.random() * enhancedResponses.greeting.length)];
        break;
        
      case "inventory_query":
        // Extract category information from the user message or context
        const category = context.entityRecognition.categories[0] || "products";
        const count = Math.floor(Math.random() * 900) + 100; // Simulate inventory count
        responseText = enhancedResponses.inventory_query[Math.floor(Math.random() * enhancedResponses.inventory_query.length)]
                      .replace("{category}", category)
                      .replace("{count}", count.toString());
        break;
        
      case "sales_forecast":
        const growthRate = Math.floor(Math.random() * 30) + 10;
        const timePeriod = ["month", "quarter", "year"][Math.floor(Math.random() * 3)];
        const forecastCategory = context.entityRecognition.categories[0] || knowledgeBase.sales.trending_categories[0];
        responseText = enhancedResponses.sales_forecast[Math.floor(Math.random() * enhancedResponses.sales_forecast.length)]
                      .replace("{growth}", growthRate.toString())
                      .replace("{category}", forecastCategory)
                      .replace("{time_period}", timePeriod);
        break;
        
      case "festival_impact":
        // Get festival information from context or default to Diwali
        const festivals = Object.keys(knowledgeBase.festivals);
        let festival = "diwali"; // Default
        
        for (let f of festivals) {
          if (userInput.toLowerCase().includes(f)) {
            festival = f;
            break;
          }
        }
        
        const festivalInfo = knowledgeBase.festivals[festival as keyof typeof knowledgeBase.festivals];
        responseText = enhancedResponses.festival_impact[Math.floor(Math.random() * enhancedResponses.festival_impact.length)]
                      .replace("{festival}", festival)
                      .replace("{impact}", festivalInfo.sales_impact)
                      .replace("{categories}", festivalInfo.popular_items.slice(0, 3).join(", "))
                      .replace("{date}", festivalInfo.date);
        break;
        
      case "product_recommendation":
        // Get recommended products based on trending categories
        const recommendedProducts = knowledgeBase.sales.trending_categories.join(", ");
        responseText = enhancedResponses.product_recommendation[Math.floor(Math.random() * enhancedResponses.product_recommendation.length)]
                      .replace("{products}", recommendedProducts);
        break;
        
      case "help":
        responseText = enhancedResponses.help[Math.floor(Math.random() * enhancedResponses.help.length)];
        break;
        
      default:
        // For unknown intents, use the ML model to generate a response
        responseText = `Based on my analysis, I think you're asking about ${context.topics.join(", ") || "inventory management"}. ` +
                      `Let me provide some insights on that. Our data shows that ${knowledgeBase.sales.trending_categories[0]} ` +
                      `is currently trending with ${knowledgeBase.sales.forecasted_growth} growth. ` +
                      `Would you like more specific information?`;
    }
    
    // Add contextual awareness based on conversation history
    if (context.conversationHistory.length > 3) {
      // If this is a follow-up question, add context
      if (!userInput.endsWith("?") && !["hello", "hi", "hey"].includes(userInput.toLowerCase()) && 
          !responseText.includes("follow-up")) {
        responseText += " Based on our conversation, I'm also tracking information about " + 
                        (context.topics.length > 0 ? context.topics.join(", ") : "your inventory needs") + 
                        ". Is there anything specific about these topics you'd like to know?";
      }
    }
    
    // Add sentiment-aware responses
    if (context.sentimentScore > 0.7) {
      responseText += " I'm glad I could be of assistance!";
    } else if (context.sentimentScore < 0.3) {
      responseText += " I apologize if the information isn't exactly what you were looking for. Could you please clarify your question?";
    }
    
    return { text: responseText, intent, confidence };
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    
    // Update the current conversation
    const updatedConversations = conversations.map(conv => 
      conv.id === activeConversation ? {...conv, messages: updatedMessages} : conv
    );
    setConversations(updatedConversations);
    
    setInputMessage("");
    setIsProcessing(true);
    setShowSuggestions(false);

    // Convert messages to format expected by mlModel
    const messageHistory = updatedMessages.map(msg => ({
      text: msg.text,
      intent: msg.intent,
      sender: msg.sender
    }));

    // Simulate ML processing with delay
    setTimeout(() => {
      try {
        // Use enhanced ML model for response generation with conversation context
        const { text, intent, confidence } = generateSmartResponse(
          inputMessage,
          conversationContext
        );
        
        const botResponse: Message = {
          id: updatedMessages.length + 1,
          text,
          sender: "bot",
          timestamp: new Date(),
          confidence,
          intent
        };
        
        const newMessages = [...updatedMessages, botResponse];
        setMessages(newMessages);
        
        // Update the current conversation
        const updatedConvsWithResponse = conversations.map(conv => 
          conv.id === activeConversation ? {...conv, messages: newMessages} : conv
        );
        setConversations(updatedConvsWithResponse);
        
        // Update conversation context
        setConversationContext(prev => ({
          ...prev,
          recentIntents: [...prev.recentIntents.slice(-4), intent],
          currentFocus: intent,
        }));
        
        // If confidence is low, notify user
        if (confidence < 0.4) {
          toast({
            title: "Low confidence response",
            description: "The AI is not very confident about this answer.",
            variant: "default"
          });
        }
      } catch (error) {
        console.error("Error in chatbot response:", error);
        toast({
          title: "Error processing request",
          description: "Something went wrong with the ML processing. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsProcessing(false);
      }
    }, 1200); // Slightly longer delay to simulate ML processing
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };
  
  const createNewConversation = () => {
    const newConvId = conversations.length > 0 ? Math.max(...conversations.map(c => c.id)) + 1 : 1;
    const initialMessage: Message = {
      id: 1,
      text: "Hello! I'm your BharatStock AI Assistant powered by ML. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
      confidence: 1.0,
      intent: "greeting"
    };
    
    const newConversation = {
      id: newConvId,
      name: `Conversation ${newConvId}`,
      messages: [initialMessage]
    };
    
    setConversations([...conversations, newConversation]);
    setActiveConversation(newConvId);
    setMessages([initialMessage]);
    setConversationContext({
      recentIntents: ["greeting"],
      topics: [],
      sentimentScore: 0.5,
      conversationHistory: [],
      entityRecognition: {
        products: [],
        categories: [],
        dates: [],
        locations: []
      }
    });
  };
  
  const switchConversation = (convId: number) => {
    const conversation = conversations.find(c => c.id === convId);
    if (conversation) {
      setActiveConversation(convId);
      setMessages(conversation.messages);
    }
  };
  
  const getQuickSuggestions = () => {
    const suggestions = [
      "What's the current inventory of electronics?",
      "Show me sales forecast for the next quarter",
      "How will Diwali impact our sales?",
      "What products should we stock up on?",
      "Which categories are trending this month?"
    ];
    
    // Context-aware suggestions based on conversation
    if (conversationContext.topics.includes("inventory") || 
        conversationContext.entityRecognition.categories.length > 0) {
      const category = conversationContext.entityRecognition.categories[0] || "electronics";
      suggestions.push(`What's our ${category} reorder recommendation?`);
      suggestions.push(`How does our ${category} stock compare to last year?`);
    }
    
    if (conversationContext.topics.includes("festival") || 
        conversationContext.topics.includes("diwali") || 
        conversationContext.topics.includes("seasonal")) {
      suggestions.push("What items should we stock for the upcoming festival season?");
      suggestions.push("When should we start preparing for Diwali inventory?");
    }
    
    // Return 4 suggestions, prioritizing context-aware ones
    return suggestions.slice(0, 4);
  };

  return (
    <Card className="w-full h-[calc(100vh-120px)] bg-gradient-to-br from-gray-900 to-black text-white border-orange-900/30 overflow-hidden shadow-xl shadow-orange-900/10">
      <CardHeader className="border-b border-orange-500/20 px-6 py-4">
        <CardTitle className="flex items-center text-lg">
          <Bot className="mr-2 h-5 w-5 text-orange-400" />
          <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent font-bold">
            BharatStock ML Assistant
          </span>
          <Badge variant="outline" className="ml-2 bg-black/50 text-orange-400 border-orange-500/40 flex items-center">
            <Brain className="mr-1 h-3 w-3" /> ML Powered
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <div className="flex flex-1 h-[calc(100vh-240px)]">
        {/* Conversation sidebar */}
        <div className="w-64 border-r border-orange-500/20 bg-black/40 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-orange-300 font-medium">Conversations</h3>
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-8 w-8 p-0 text-orange-400 hover:text-orange-300 hover:bg-orange-950/50"
              onClick={createNewConversation}
            >
              <PlusCircle className="h-4 w-4" />
              <span className="sr-only">New conversation</span>
            </Button>
          </div>
          
          <div className="space-y-2">
            {conversations.map(conv => (
              <Button
                key={conv.id}
                variant={activeConversation === conv.id ? "secondary" : "ghost"}
                className={`w-full justify-start text-left ${
                  activeConversation === conv.id 
                    ? "bg-orange-950/50 text-orange-200 hover:bg-orange-950/70" 
                    : "text-gray-300 hover:bg-gray-800/50"
                }`}
                onClick={() => switchConversation(conv.id)}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                <span className="truncate">{conv.name}</span>
              </Button>
            ))}
          </div>
        </div>
        
        {/* Main chat area */}
        <div className="flex-1 flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <div className="px-4 pt-2 bg-gray-900/40 border-b border-orange-500/20">
              <TabsList className="bg-black/40">
                <TabsTrigger value="chat" className="data-[state=active]:bg-orange-950/50 data-[state=active]:text-orange-300">Chat</TabsTrigger>
                <TabsTrigger value="insights" className="data-[state=active]:bg-orange-950/50 data-[state=active]:text-orange-300">ML Insights</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="chat" className="flex-1 flex flex-col mt-0 p-0">
              <ScrollArea className="flex-1 p-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`mb-4 flex ${
                      message.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`rounded-lg p-3 max-w-[80%] ${
                        message.sender === "user"
                          ? "bg-orange-600 text-white"
                          : "bg-gray-800/80 border border-orange-500/20"
                      }`}
                    >
                      <div className="flex items-center mb-1">
                        {message.sender === "bot" ? (
                          <BotIcon className="h-3 w-3 mr-1 text-orange-400" />
                        ) : (
                          <User className="h-3 w-3 mr-1" />
                        )}
                        <span className="text-xs opacity-70">
                          {message.sender === "user" ? "You" : "Assistant"} • {message.timestamp.toLocaleTimeString()}
                        </span>
                        
                        {message.sender === "bot" && message.confidence !== undefined && (
                          <span className="text-xs ml-1 opacity-60">
                            {message.confidence > 0.7 && <Sparkles className="inline h-2 w-2 ml-1 text-orange-400" />}
                            {message.confidence > 0.6 ? "High confidence" : 
                              message.confidence > 0.4 ? "Medium confidence" : "Low confidence"}
                          </span>
                        )}
                      </div>
                      <p className="text-sm">{message.text}</p>
                      {message.intent && message.sender === "bot" && (
                        <div className="mt-1 text-xs opacity-50">Intent: {message.intent.replace('_', ' ')}</div>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </ScrollArea>
              
              <div className="px-4 py-3 bg-black/40 border-t border-orange-500/20">
                {showSuggestions && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {getQuickSuggestions().map((suggestion, idx) => (
                      <Button
                        key={idx}
                        size="sm"
                        variant="outline"
                        className="text-xs bg-orange-950/30 text-orange-300 border-orange-500/40 hover:bg-orange-900/30"
                        onClick={() => {
                          setInputMessage(suggestion);
                          setShowSuggestions(false);
                        }}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full border-orange-500/40 text-orange-400 hover:bg-orange-950/50 hover:text-orange-300"
                    onClick={() => setShowSuggestions(!showSuggestions)}
                  >
                    <PlusCircle className="h-4 w-4" />
                  </Button>
                  <Input
                    placeholder={isProcessing ? "Processing request..." : "Type your message..."}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 bg-gray-800/50 border-orange-500/30 text-white placeholder:text-gray-400 focus-visible:ring-orange-500/50"
                    disabled={isProcessing}
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    size="icon" 
                    disabled={isProcessing}
                    aria-label="Send message"
                    className="bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="insights" className="flex-1 mt-0 p-0">
              <ScrollArea className="h-full p-6">
                <div className="space-y-6">
                  <div className="bg-gray-800/60 border border-orange-500/20 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-orange-300 mb-2">Conversation Intelligence</h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-300 mb-1">Recent Topics</p>
                        <div className="flex flex-wrap gap-2">
                          {conversationContext.topics.length > 0 ? (
                            conversationContext.topics.map((topic, idx) => (
                              <Badge key={idx} className="bg-orange-950/50 text-orange-300 border-orange-500/40">
                                {topic}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-sm text-gray-400">No topics detected yet</span>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-300 mb-1">Entity Recognition</p>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <p className="text-xs text-gray-400">Categories</p>
                            {conversationContext.entityRecognition.categories.length > 0 ? (
                              <ul className="text-sm ml-3 list-disc">
                                {conversationContext.entityRecognition.categories.map((cat, idx) => (
                                  <li key={idx}>{cat}</li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-xs text-gray-500">None detected</p>
                            )}
                          </div>
                          
                          <div>
                            <p className="text-xs text-gray-400">Dates</p>
                            {conversationContext.entityRecognition.dates.length > 0 ? (
                              <ul className="text-sm ml-3 list-disc">
                                {conversationContext.entityRecognition.dates.map((date, idx) => (
                                  <li key={idx}>{date}</li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-xs text-gray-500">None detected</p>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-300 mb-1">Sentiment Analysis</p>
                        <div className="w-full bg-gray-700 h-2 rounded-full">
                          <div 
                            className="h-full rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                            style={{ width: `${conversationContext.sentimentScore * 100}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-400 mt-1">
                          <span>Negative</span>
                          <span>Neutral</span>
                          <span>Positive</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/60 border border-orange-500/20 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-orange-300 mb-2">Recommended Actions</h3>
                    <div className="space-y-3">
                      {conversationContext.topics.includes("inventory") || 
                      conversationContext.entityRecognition.categories.length > 0 ? (
                        <div className="flex items-start gap-3 p-3 bg-orange-950/20 rounded-md">
                          <div className="rounded-full bg-orange-900/50 p-2">
                            <Bot className="h-4 w-4 text-orange-300" />
                          </div>
                          <div>
                            <p className="font-medium text-orange-200">Inventory optimization suggested</p>
                            <p className="text-sm text-gray-300 mt-1">
                              Based on your conversation, I recommend reviewing stock levels for 
                              {conversationContext.entityRecognition.categories[0] || "trending categories"}. 
                              Would you like to see a detailed analysis?
                            </p>
                          </div>
                        </div>
                      ) : null}
                      
                      {conversationContext.topics.includes("sales") || 
                      conversationContext.topics.includes("forecast") ? (
                        <div className="flex items-start gap-3 p-3 bg-orange-950/20 rounded-md">
                          <div className="rounded-full bg-orange-900/50 p-2">
                            <BarChart className="h-4 w-4 text-orange-300" />
                          </div>
                          <div>
                            <p className="font-medium text-orange-200">Sales forecast available</p>
                            <p className="text-sm text-gray-300 mt-1">
                              I can generate a detailed sales forecast for the next quarter based on historical data
                              and current market trends. Would you like to see the projection?
                            </p>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Card>
  );
};

export default Chatbot;
