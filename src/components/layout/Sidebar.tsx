
import { Link, useLocation } from "react-router-dom";
import {
  Banknote,
  BarChart3,
  Brain,
  CircuitBoard,
  Cpu,
  Home,
  LineChart,
  Package,
  Settings,
  Store,
  Truck,
  Warehouse,
  Bot,
  ChevronRight,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMobile } from "@/hooks/use-mobile";

interface NavItemProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  isActive?: boolean;
}

const NavItem = ({ href, label, icon, isActive }: NavItemProps) => {
  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      className={`w-full justify-start ${
        isActive ? "bg-muted hover:bg-muted" : ""
      }`}
      asChild
    >
      <Link to={href}>
        {icon}
        {label}
      </Link>
    </Button>
  );
};

const Sidebar = ({ closeSidebar }: { closeSidebar?: () => void }) => {
  const location = useLocation();
  const { isMobile } = useMobile();

  const isActive = (href: string) => {
    return location.pathname === href;
  };

  const handleClick = () => {
    if (isMobile && closeSidebar) {
      closeSidebar();
    }
  };

  return (
    <div className="h-full w-full flex flex-col gap-2 py-2 overflow-hidden">
      <div className="px-3 py-2">
        <h2 className="mb-2 px-4 text-lg font-semibold">BharatStock</h2>
        <div className="space-y-1">
          <NavItem
            href="/"
            label="Dashboard"
            icon={<Home className="mr-2 h-4 w-4" />}
            isActive={isActive("/")}
          />
          <div className="pl-4 pr-2 py-1 flex items-center text-xs text-muted-foreground">
            Inventory
            <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
          </div>
          <NavItem
            href="/inventory"
            label="Inventory"
            icon={<Package className="mr-2 h-4 w-4" />}
            isActive={isActive("/inventory")}
          />
          <NavItem
            href="/orders"
            label="Orders"
            icon={<Banknote className="mr-2 h-4 w-4" />}
            isActive={isActive("/orders")}
          />
          <NavItem
            href="/suppliers"
            label="Suppliers"
            icon={<Truck className="mr-2 h-4 w-4" />}
            isActive={isActive("/suppliers")}
          />
          <NavItem
            href="/warehouse"
            label="Warehouse"
            icon={<Warehouse className="mr-2 h-4 w-4" />}
            isActive={isActive("/warehouse")}
          />
          
          <div className="pl-4 pr-2 py-1 flex items-center text-xs text-muted-foreground">
            Analytics
            <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
          </div>
          <NavItem
            href="/ml-insights"
            label="ML Insights"
            icon={<Brain className="mr-2 h-4 w-4" />}
            isActive={isActive("/ml-insights")}
          />
          <NavItem
            href="/advanced-analysis"
            label="Advanced Analysis"
            icon={<TrendingUp className="mr-2 h-4 w-4" />}
            isActive={isActive("/advanced-analysis")}
          />
          
          <div className="pl-4 pr-2 py-1 flex items-center text-xs text-muted-foreground">
            Tools
            <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
          </div>
          <NavItem
            href="/chatbot"
            label="AI Assistant"
            icon={<Bot className="mr-2 h-4 w-4" />}
            isActive={isActive("/chatbot")}
          />
          <NavItem
            href="/settings"
            label="Settings"
            icon={<Settings className="mr-2 h-4 w-4" />}
            isActive={isActive("/settings")}
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
