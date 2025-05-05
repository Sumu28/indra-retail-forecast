
import React, { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const getBotResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
    return "Hello! How can I assist you with BharatStock inventory management today?";
  } else if (lowerMessage.includes("stock") || lowerMessage.includes("inventory")) {
    return "Based on our ML predictions, your current inventory levels are sufficient for most categories, but you might want to increase stock of festival items as Diwali approaches.";
  } else if (lowerMessage.includes("festival") || lowerMessage.includes("seasonal")) {
    return "Our ML models predict a 86% increase in sales during the upcoming Diwali season. Consider stocking up on lights, decorations, gift sets, and traditional clothing.";
  } else if (lowerMessage.includes("supplier") || lowerMessage.includes("vendors")) {
    return "You currently have 74 active suppliers. Would you like to see performance metrics or contact information for any specific supplier?";
  } else if (lowerMessage.includes("ml") || lowerMessage.includes("predict") || lowerMessage.includes("forecast")) {
    return "Our ML forecasting uses historical sales data, seasonal patterns, festival calendars, and market trends to predict demand. The model has 87% accuracy for short-term predictions.";
  } else if (lowerMessage.includes("report") || lowerMessage.includes("analytics")) {
    return "I can generate custom reports based on your requirements. Would you like a sales report, inventory report, or supplier performance report?";
  } else {
    return "I'm not sure how to respond to that. Would you like information about inventory levels, sales forecasts, or supplier management?";
  }
};

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your BharatStock Assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");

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

    // Simulate bot response with slight delay
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 600);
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
          BharatStock Assistant
          <Badge variant="outline" className="ml-2 bg-green-50 text-green-700 border-green-200">
            Online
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
                </div>
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          ))}
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <div className="flex w-full gap-2">
          <Input
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button onClick={handleSendMessage} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default Chatbot;
