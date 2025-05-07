
import React from "react";

type MainLayoutProps = {
  children: React.ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="flex min-h-screen">
      <div className="fixed inset-y-0 left-0 w-64 border-r border-border bg-card z-10">
        {/* Sidebar is included directly in the pages now */}
      </div>
      <div className="ml-64 flex-1">
        <div className="container mx-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
