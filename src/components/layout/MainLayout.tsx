
import React from "react";
import Sidebar from "./Sidebar";

type MainLayoutProps = {
  children: React.ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <Sidebar>
      <div className="container mx-auto p-6">
        {children}
      </div>
    </Sidebar>
  );
};

export default MainLayout;
