
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import InventoryPage from "./pages/InventoryPage";
import OrdersPage from "./pages/OrdersPage";
import SuppliersPage from "./pages/SuppliersPage";
import WarehousePage from "./pages/WarehousePage";
import MLInsightsPage from "./pages/MLInsightsPage";
import SettingsPage from "./pages/SettingsPage";
import ChatbotPage from "./pages/ChatbotPage";
import AdvancedAnalysisPage from "./pages/AdvancedAnalysisPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/suppliers" element={<SuppliersPage />} />
        <Route path="/warehouse" element={<WarehousePage />} />
        <Route path="/ml-insights" element={<MLInsightsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/chatbot" element={<ChatbotPage />} />
        <Route path="/advanced-analysis" element={<AdvancedAnalysisPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
