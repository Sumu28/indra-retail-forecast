
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Brain, Sparkles } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  confidence?: number;
  intent?: string;
}

// NLP model simulation using keyword extraction and intent classification
const mlModel = {
  // Extract keywords from user input
  extractKeywords: (input: string): string[] => {
    const keywords = [
      "inventory", "stock", "warehouse", "supplier", "vendors", 
      "forecast", "predict", "ml", "analytics", "report",
      "festival", "seasonal", "diwali", "sales", "hello", "hi"
    ];
    
    return keywords.filter(keyword => 
      input.toLowerCase().includes(keyword.toLowerCase())
    );
  },
  
  // Classify intent based on keywords
  classifyIntent: (keywords: string[]): { intent: string; confidence: number } => {
    const intents = {
      "greeting": ["hello", "hi"],
      "inventory_query": ["inventory", "stock", "warehouse"],
      "supplier_query": ["supplier", "vendors"],
      "forecast_query": ["forecast", "predict", "ml"],
      "analytics_query": ["analytics", "report"],
      "seasonal_query": ["festival", "seasonal", "diwali", "sales"]
    };
    
    let maxConfidence = 0;
    let classifiedIntent = "unknown";
    
    // Calculate confidence for each intent based on keyword matches
    Object.entries(intents).forEach(([intent, intentKeywords]) => {
      const matches = intentKeywords.filter(k => keywords.includes(k)).length;
      const intentConfidence = keywords.length > 0 ? matches / keywords.length : 0;
      
      if (intentConfidence > maxConfidence) {
        maxConfidence = intentConfidence;
        classifiedIntent = intent;
      }
    });
    
    // Boost confidence if there are strong signals
    if (maxConfidence > 0 && maxConfidence < 0.8 && keywords.length > 0) {
      maxConfidence += 0.1; // Boost confidence slightly
    }
    
    return { intent: classifiedIntent, confidence: maxConfidence };
  }
};

// Knowledge base for responses with context awareness
const knowledgeBase = {
  "greeting": [
    "Hello! I'm your BharatStock AI Assistant. How can I help with your inventory management today?",
    "Hi there! Welcome to BharatStock. I'm here to assist with inventory, forecasting, or supplier management."
  ],
  "inventory_query": [
    "Based on our ML analysis, your inventory levels are optimal for most categories. However, festival items may need restocking as Diwali approaches.",
    "Our machine learning model indicates that you have sufficient stock for regular items. Would you like specific inventory metrics or recommendations?"
  ],
  "seasonal_query": [
    "Our ML models predict an 86% increase in sales during the upcoming Diwali season. Consider increasing stock of lights, decorations, gift sets, and traditional clothing.",
    "Seasonal analysis shows strong correlation between festival periods and increased demand. Our algorithm recommends 35% more inventory for seasonal items."
  ],
  "supplier_query": [
    "You currently have 74 active suppliers. Our ML ranking shows that 12 suppliers are performing below efficiency thresholds. Would you like supplier performance metrics?",
    "Supplier analysis complete. Based on delivery times and quality metrics, the system recommends reviewing contracts with 5 underperforming vendors."
  ],
  "forecast_query": [
    "Our ML forecasting uses a hybrid model that combines historical sales data, seasonal patterns, festival calendars, and market trends to predict demand with 87% accuracy.",
    "The latest forecast model has been trained on 3 years of your transaction data plus market indicators. It predicts a 23% growth in Q4 with 87% confidence."
  ],
  "analytics_query": [
    "I can generate custom analytics using our machine learning pipeline. Would you like a sales report, inventory optimization report, or supplier performance analysis?",
    "Our ML-powered analytics can identify patterns and anomalies in your business data. What specific insights are you looking for today?"
  ],
  "unknown": [
    "I'm not sure I understood that query. As your BharatStock AI assistant, I can provide insights about inventory, sales forecasts, or supplier management. How can I assist you?",
    "I don't have enough context to answer that effectively. Would you like information about inventory levels, sales forecasts, or supplier management?"
  ]
};

// Select a response based on intent and previous context
const getBotResponse = (message: string, previousMessages: Message[]): { text: string; intent: string; confidence: number } => {
  const keywords = mlModel.extractKeywords(message);
  const { intent, confidence } = mlModel.classifyIntent(keywords);
  
  // Check context from previous messages for better responses
  let contextualIntent = intent;
  if (intent === "unknown" && previousMessages.length > 0) {
    // Try to use previous context if current intent is unclear
    const recentMessages = previousMessages.slice(-3);
    const recentIntents = recentMessages
      .filter(msg => msg.sender === "bot" && msg.intent)
      .map(msg => msg.intent);
    
    if (recentIntents.length > 0) {
      // Use most recent intent as context
      contextualIntent = recentIntents[recentIntents.length - 1] || "unknown";
    }
  }
  
  // Select response from knowledge base
  const responses = knowledgeBase[contextualIntent] || knowledgeBase.unknown;
  const responseIndex = Math.floor(Math.random() * responses.length);
  
  return { 
    text: responses[responseIndex], 
    intent: contextualIntent,
    confidence: confidence 
  };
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
  const [inputMessage, setInputMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsProcessing(true);

    // Simulate ML processing with delay
    setTimeout(() => {
      const { text, intent, confidence } = getBotResponse(inputMessage, messages);
      
      const botResponse: Message = {
        id: messages.length + 2,
        text,
        sender: "bot",
        timestamp: new Date(),
        confidence,
        intent
      };
      
      setMessages((prev) => [...prev, botResponse]);
      setIsProcessing(false);
    }, 1200); // Slightly longer delay to simulate ML processing
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  // Auto-scroll to bottom when new messages arrive
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Card className="w-full h-[calc(100vh-120px)]">
      <CardHeader className="border-b px-6 py-4">
        <CardTitle className="flex items-center text-lg">
          <Bot className="mr-2 h-5 w-5 text-primary" />
          BharatStock ML Assistant
          <Badge variant="outline" className="ml-2 bg-green-50 text-green-700 border-green-200 flex items-center">
            <Brain className="mr-1 h-3 w-3" /> ML Powered
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1">
        <ScrollArea className="h-[calc(100vh-240px)] p-6">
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
                    ? "bg-primary text-white"
                    : "bg-muted"
                }`}
              >
                <div className="flex items-center mb-1">
                  {message.sender === "bot" ? (
                    <Bot className="h-3 w-3 mr-1" />
                  ) : (
                    <User className="h-3 w-3 mr-1" />
                  )}
                  <span className="text-xs opacity-70">
                    {message.sender === "user" ? "You" : "Assistant"} • {message.timestamp.toLocaleTimeString()}
                  </span>
                  
                  {message.sender === "bot" && message.confidence !== undefined && (
                    <span className="text-xs ml-1 opacity-60">
                      {message.confidence > 0.8 && <Sparkles className="inline h-2 w-2 ml-1" />}
                      {message.confidence > 0.5 ? "High confidence" : "Medium confidence"}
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
      </CardContent>
      <CardFooter className="p-4 border-t">
        <div className="flex w-full gap-2">
          <Input
            placeholder={isProcessing ? "Processing request..." : "Type your message..."}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
            disabled={isProcessing}
          />
          <Button onClick={handleSendMessage} size="icon" disabled={isProcessing}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default Chatbot;
