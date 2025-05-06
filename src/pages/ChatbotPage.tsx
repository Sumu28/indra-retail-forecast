
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import Chatbot from "@/components/chatbot/Chatbot";

const ChatbotPage = () => {
  return (
    <MainLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Chat Assistant</h1>
          <p className="text-muted-foreground">
            Ask questions about inventory, sales forecasts, product trends, or get advanced ML insights
          </p>
        </div>
        <Chatbot />
      </div>
    </MainLayout>
  );
};

export default ChatbotPage;
