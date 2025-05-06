
import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Brain, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { mlModel } from "./ChatbotUtils";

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
}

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
  const [conversationContext, setConversationContext] = useState<ConversationContext>({
    recentIntents: ["greeting"],
    topics: [],
    sentimentScore: 0.5,
  });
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
      const extractedKeywords = mlModel.extractKeywords(allMessageText);
      const topics = extractedKeywords
        .filter(k => k.relevance > 0.6)
        .slice(0, 5)
        .map(k => k.keyword);
      
      // Update conversation context
      setConversationContext(prev => ({
        ...prev,
        recentIntents,
        topics,
        currentFocus: recentIntents[recentIntents.length - 1],
      }));
    }
  }, [messages]);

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

    // Convert messages to format expected by mlModel
    const messageHistory = messages.map(msg => ({
      text: msg.text,
      intent: msg.intent,
      sender: msg.sender
    }));

    // Simulate ML processing with delay
    setTimeout(() => {
      try {
        // Use enhanced ML model for response generation with conversation context
        const { text, intent, confidence } = mlModel.generateResponse(
          inputMessage, 
          messageHistory,
          conversationContext
        );
        
        const botResponse: Message = {
          id: messages.length + 2,
          text,
          sender: "bot",
          timestamp: new Date(),
          confidence,
          intent
        };
        
        setMessages((prev) => [...prev, botResponse]);
        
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
                      {message.confidence > 0.7 && <Sparkles className="inline h-2 w-2 ml-1" />}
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
          <Button 
            onClick={handleSendMessage} 
            size="icon" 
            disabled={isProcessing}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default Chatbot;
