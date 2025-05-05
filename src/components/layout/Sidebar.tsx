
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  ChevronLeft, 
  ChevronRight, 
  Settings, 
  ShoppingCart, 
  BarChart, 
  Package, 
  Warehouse, 
  Users, 
  MessageCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type SidebarProps = {
  children: React.ReactNode;
};

const Sidebar = ({ children }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { 
      name: "Dashboard", 
      path: "/", 
      icon: <BarChart size={20} />,
      badge: null 
    },
    { 
      name: "Inventory", 
      path: "/inventory", 
      icon: <Package size={20} />,
      badge: "524" 
    },
    { 
      name: "Warehouse", 
      path: "/warehouse", 
      icon: <Warehouse size={20} />,
      badge: null 
    },
    { 
      name: "Suppliers", 
      path: "/suppliers", 
      icon: <Users size={20} />,
      badge: null 
    },
    { 
      name: "Orders", 
      path: "/orders", 
      icon: <ShoppingCart size={20} />,
      badge: "12" 
    },
    { 
      name: "ML Insights", 
      path: "/insights", 
      icon: <BarChart size={20} />,
      badge: "New"
    },
    { 
      name: "Settings", 
      path: "/settings", 
      icon: <Settings size={20} />,
      badge: null 
    },
    { 
      name: "Chat Assistant", 
      path: "/chatbot", 
      icon: <MessageCircle size={20} />,
      badge: null 
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <div 
        className={cn(
          "bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 flex flex-col",
          collapsed ? "w-[70px]" : "w-[240px]"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          {!collapsed && (
            <h1 className="font-bold text-lg text-white">
              <span className="text-orange-400">Bharat</span>Stock
            </h1>
          )}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setCollapsed(!collapsed)}
            className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground ml-auto"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </Button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {navigationItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    "flex items-center px-3 py-2 rounded-md transition-colors text-sidebar-foreground/90 hover:text-sidebar-foreground hover:bg-sidebar-accent group",
                    location.pathname === item.path && "bg-sidebar-accent text-sidebar-foreground"
                  )}
                >
                  <span className="mr-3">{item.icon}</span>
                  {!collapsed && (
                    <span className="flex-1">{item.name}</span>
                  )}
                  {!collapsed && item.badge && (
                    <Badge variant="outline" className="ml-auto text-xs px-1.5 py-0.5 bg-primary/20 text-primary-foreground border-primary/20">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary-foreground font-medium">
              BS
            </div>
            {!collapsed && (
              <div className="ml-3">
                <p className="text-sm font-medium">Admin User</p>
                <p className="text-xs text-sidebar-foreground/70">Admin</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default Sidebar;
