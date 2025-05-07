
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import Chatbot from "@/components/chatbot/Chatbot";
import Sidebar from "@/components/layout/Sidebar";

const ChatbotPage = () => {
  return (
    <div className="flex min-h-screen">
      <div className="fixed inset-y-0 left-0 w-64 border-r border-border bg-card z-10">
        <Sidebar />
      </div>
      <div className="ml-64 flex-1">
        <div className="container mx-auto p-6">
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">AI Chat Assistant</h1>
              <p className="text-muted-foreground">
                Ask questions about inventory, sales forecasts, product trends, or get advanced ML insights
              </p>
            </div>
            <Chatbot />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
