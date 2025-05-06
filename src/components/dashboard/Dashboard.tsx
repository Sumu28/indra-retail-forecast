
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AreaChart, BarChart, LineChart, PieChart } from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowUp, ArrowDown, Calendar, BarChart as BarChartIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Extended sales data for different time periods
const salesData = {
  weekly: [
    { period: "Week 1", sales: 15000 },
    { period: "Week 2", sales: 17500 },
    { period: "Week 3", sales: 14000 },
    { period: "Week 4", sales: 19500 },
  ],
  monthly: [
    { period: "Jan", sales: 45000 },
    { period: "Feb", sales: 52000 },
    { period: "Mar", sales: 49000 },
    { period: "Apr", sales: 63000 },
    { period: "May", sales: 58000 },
    { period: "Jun", sales: 71000 },
  ],
  quarterly: [
    { period: "Q1", sales: 146000 },
    { period: "Q2", sales: 192000 },
    { period: "Q3", sales: 210000 },
    { period: "Q4", sales: 185000 },
  ]
};

const inventoryData = [
  { name: "Clothing", value: 35 },
  { name: "Electronics", value: 25 },
  { name: "Home Decor", value: 15 },
  { name: "Beauty", value: 10 },
  { name: "Others", value: 15 },
];

const recentProducts = [
  { name: "Festive Kurta Set", stock: 156, price: "₹1,599", category: "Clothing" },
  { name: "Premium Spice Gift Box", stock: 89, price: "₹899", category: "Food" },
  { name: "Diwali Decor Set", stock: 42, price: "₹1,299", category: "Home Decor" },
  { name: "Smartphone Model X", stock: 78, price: "₹24,999", category: "Electronics" },
  { name: "Traditional Jewelry Set", stock: 34, price: "₹3,599", category: "Accessories" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [timeFilter, setTimeFilter] = useState("monthly");
  const [isAnalyticsDialogOpen, setIsAnalyticsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("recent-products");
  
  // Animation effect for 3D hover
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  
  // Data for the current time filter
  const currentSalesData = salesData[timeFilter as keyof typeof salesData];
  
  const handleAnalyticsClick = () => {
    setIsAnalyticsDialogOpen(true);
  };
  
  const handleNavigateToChatbot = () => {
    navigate("/chatbot");
    setIsAnalyticsDialogOpen(false);
  };
  
  const handleNavigateToMLInsights = () => {
    navigate("/ml-insights");
    setIsAnalyticsDialogOpen(false);
  };

  // Function for 3D card tilt effect
  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>, cardIndex: number) => {
    if (hoveredCard === cardIndex) {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate the tilt
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = (centerY - y) / 10;
      const tiltY = (x - centerX) / 10;
      
      // Apply the transform
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    }
  };
  
  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    setHoveredCard(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-3d">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your inventory.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-9 btn-futuristic">
            <Calendar className="mr-2 h-4 w-4" />
            May 6, 2025
          </Button>
          <Button size="sm" className="h-9 bg-orange-600 hover:bg-orange-700 text-white" onClick={handleAnalyticsClick}>
            <BarChartIcon className="mr-2 h-4 w-4" />
            Analytics
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card 
          className="card-3d transition-all duration-300 border-orange-500/20 bg-gradient-to-br from-gray-900 to-black" 
          onMouseMove={(e) => handleCardMove(e, 1)} 
          onMouseEnter={() => setHoveredCard(1)}
          onMouseLeave={handleCardLeave}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-300">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">₹4,35,892</div>
              <Badge className="bg-green-900/30 text-green-400 hover:bg-green-900/40 border border-green-500/30">
                <ArrowUp className="mr-1 h-4 w-4" />
                12%
              </Badge>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Compared to last month
            </p>
          </CardContent>
        </Card>
        
        <Card 
          className="card-3d transition-all duration-300 border-orange-500/20 bg-gradient-to-br from-gray-900 to-black" 
          onMouseMove={(e) => handleCardMove(e, 2)} 
          onMouseEnter={() => setHoveredCard(2)}
          onMouseLeave={handleCardLeave}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-300">
              Products in Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">3,758</div>
              <Badge className="bg-amber-900/30 text-amber-400 hover:bg-amber-900/40 border border-amber-500/30">
                <ArrowDown className="mr-1 h-4 w-4" />
                3%
              </Badge>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              18 products below threshold
            </p>
          </CardContent>
        </Card>
        
        <Card 
          className="card-3d transition-all duration-300 border-orange-500/20 bg-gradient-to-br from-gray-900 to-black" 
          onMouseMove={(e) => handleCardMove(e, 3)} 
          onMouseEnter={() => setHoveredCard(3)}
          onMouseLeave={handleCardLeave}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-300">
              Pending Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">48</div>
              <Badge className="bg-green-900/30 text-green-400 hover:bg-green-900/40 border border-green-500/30">
                <ArrowUp className="mr-1 h-4 w-4" />
                8%
              </Badge>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              12 require urgent attention
            </p>
          </CardContent>
        </Card>
        
        <Card 
          className="card-3d transition-all duration-300 border-orange-500/20 bg-gradient-to-br from-gray-900 to-black" 
          onMouseMove={(e) => handleCardMove(e, 4)} 
          onMouseEnter={() => setHoveredCard(4)}
          onMouseLeave={handleCardLeave}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-300">
              Active Suppliers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">74</div>
              <Badge className="bg-blue-900/30 text-blue-400 hover:bg-blue-900/40 border border-blue-500/30">
                +2
              </Badge>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              5 pending applications
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-6">
        <Card className="md:col-span-4 card-3d border-orange-500/20 bg-gradient-to-br from-gray-900 to-black">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-orange-300">Sales Overview</CardTitle>
              <p className="text-sm text-gray-400">
                Revenue for the {timeFilter === "weekly" ? "current month by week" : 
                                timeFilter === "monthly" ? "current year by month" : "current year by quarter"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant={timeFilter === "quarterly" ? "default" : "outline"} 
                size="sm"
                onClick={() => setTimeFilter("quarterly")}
                className={timeFilter === "quarterly" ? 
                  "bg-orange-600 hover:bg-orange-700 text-white" : 
                  "btn-futuristic"}
              >
                Quarterly
              </Button>
              <Button 
                variant={timeFilter === "monthly" ? "default" : "outline"} 
                size="sm"
                onClick={() => setTimeFilter("monthly")}
                className={timeFilter === "monthly" ? 
                  "bg-orange-600 hover:bg-orange-700 text-white" : 
                  "btn-futuristic"}
              >
                Monthly
              </Button>
              <Button 
                variant={timeFilter === "weekly" ? "default" : "outline"} 
                size="sm"
                onClick={() => setTimeFilter("weekly")}
                className={timeFilter === "weekly" ? 
                  "bg-orange-600 hover:bg-orange-700 text-white" : 
                  "btn-futuristic"}
              >
                Weekly
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <AreaChart
              className="h-72"
              data={currentSalesData}
              categories={["sales"]}
              index="period"
              valueFormatter={(value) => `₹${value.toLocaleString()}`}
              colors={["orange"]}
              yAxisWidth={60}
            />
          </CardContent>
        </Card>

        <Card className="md:col-span-2 card-3d border-orange-500/20 bg-gradient-to-br from-gray-900 to-black">
          <CardHeader>
            <CardTitle className="text-orange-300">Inventory Breakdown</CardTitle>
            <p className="text-sm text-gray-400">
              By product category
            </p>
          </CardHeader>
          <CardContent>
            <PieChart
              className="h-72"
              data={inventoryData}
              category="value"
              index="name"
              valueFormatter={(value) => `${value}%`}
              colors={["orange", "amber", "yellow", "red", "indigo"]}
            />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="recent-products" value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList className="bg-black/40 border border-orange-500/20">
            <TabsTrigger 
              value="recent-products"
              className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
            >
              Recent Products
            </TabsTrigger>
            <TabsTrigger 
              value="ml-insights"
              className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
            >
              ML Insights
            </TabsTrigger>
            <TabsTrigger 
              value="seasonal-trends"
              className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
            >
              Seasonal Trends
            </TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm" className="btn-futuristic">View All</Button>
        </div>
        
        <TabsContent value="recent-products">
          <Card className="card-3d border-orange-500/20 bg-gradient-to-br from-gray-900 to-black">
            <CardContent className="p-0">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>Stock</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProducts.map((product, index) => (
                    <tr key={index}>
                      <td className="text-gray-200">{product.name}</td>
                      <td>{product.stock}</td>
                      <td>{product.price}</td>
                      <td>{product.category}</td>
                      <td>
                        {product.stock > 100 ? (
                          <Badge className="bg-green-900/30 text-green-400 border border-green-500/30">
                            In Stock
                          </Badge>
                        ) : product.stock > 50 ? (
                          <Badge className="bg-amber-900/30 text-amber-400 border border-amber-500/30">
                            Medium
                          </Badge>
                        ) : (
                          <Badge className="bg-red-900/30 text-red-400 border border-red-500/30">
                            Low Stock
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ml-insights">
          <Card className="p-6 card-3d border-orange-500/20 bg-gradient-to-br from-gray-900 to-black">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-orange-300">ML Predictions for Next Month</h3>
                <p className="text-sm text-gray-400">Based on historical data and seasonal trends</p>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="p-4 border border-orange-500/20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
                  <h4 className="font-medium text-orange-300">Trending Categories</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-orange-600 mr-2"></span>
                      Festive Clothing (+24%)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-orange-500 mr-2"></span>
                      Home Decor (+18%)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-orange-400 mr-2"></span>
                      Electronics (+12%)
                    </li>
                  </ul>
                </Card>

                <Card className="p-4 border border-orange-500/20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
                  <h4 className="font-medium text-orange-300">Stock Alerts</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-red-500 mr-2"></span>
                      Smartphones (Critical)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-amber-500 mr-2"></span>
                      Festival Lights (Warning)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                      Kitchen Appliances (Good)
                    </li>
                  </ul>
                </Card>

                <Card className="p-4 border border-orange-500/20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
                  <h4 className="font-medium text-orange-300">Recommended Actions</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-orange-600 mr-2"></span>
                      Increase Festive Stock by 30%
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-orange-500 mr-2"></span>
                      Reorder Electronics (3 weeks)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-orange-400 mr-2"></span>
                      Discount Winter Inventory
                    </li>
                  </ul>
                </Card>
              </div>

              <div className="mt-4">
                <BarChart
                  className="h-64"
                  data={[
                    { category: "Diwali", actual: 65, predicted: 82 },
                    { category: "Wedding", actual: 45, predicted: 56 },
                    { category: "Summer", actual: 48, predicted: 42 },
                    { category: "Monsoon", actual: 38, predicted: 30 },
                    { category: "Winter", actual: 52, predicted: 60 },
                  ]}
                  categories={["actual", "predicted"]}
                  index="category"
                  valueFormatter={(value) => `${value}%`}
                  colors={["orange", "amber"]}
                  yAxisWidth={48}
                />
                <p className="text-xs text-center text-gray-400 mt-2">
                  Actual vs. Predicted Seasonal Demand (%)
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="seasonal-trends">
          <Card className="p-6 card-3d border-orange-500/20 bg-gradient-to-br from-gray-900 to-black">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-orange-300">Upcoming Festival Impact</h3>
                <p className="text-sm text-gray-400">Predicted sales impact for upcoming Indian festivals</p>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <Card className="p-4 bg-gradient-to-br from-orange-950/60 to-amber-950/40 border-orange-500/20">
                  <h4 className="font-medium text-orange-300">Diwali Season</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-orange-400">+86%</span></p>
                  <p className="text-xs text-gray-400 mt-2">Stock up on: Lights, Decor, Gift Sets, Traditional Wear</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-red-950/60 to-pink-950/40 border-red-500/20">
                  <h4 className="font-medium text-red-300">Wedding Season</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-red-400">+64%</span></p>
                  <p className="text-xs text-gray-400 mt-2">Stock up on: Jewelry, Formal Wear, Gifts, Home Goods</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-green-950/60 to-emerald-950/40 border-green-500/20">
                  <h4 className="font-medium text-green-300">Holi</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-green-400">+42%</span></p>
                  <p className="text-xs text-gray-400 mt-2">Stock up on: Colors, Water Guns, White Clothing, Sweets</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-blue-950/60 to-indigo-950/40 border-blue-500/20">
                  <h4 className="font-medium text-blue-300">Back to School</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-blue-400">+38%</span></p>
                  <p className="text-xs text-gray-400 mt-2">Stock up on: Stationery, Uniforms, Bags, Electronics</p>
                </Card>
              </div>

              <div className="mt-4">
                <LineChart
                  className="h-72"
                  data={[
                    { month: "Jan", electronics: 45, clothing: 60, home: 35, festival: 20 },
                    { month: "Feb", electronics: 50, clothing: 55, home: 30, festival: 15 },
                    { month: "Mar", electronics: 55, clothing: 50, home: 35, festival: 40 },
                    { month: "Apr", electronics: 60, clothing: 45, home: 40, festival: 30 },
                    { month: "May", electronics: 65, clothing: 40, home: 45, festival: 25 },
                    { month: "Jun", electronics: 70, clothing: 50, home: 50, festival: 30 },
                    { month: "Jul", electronics: 75, clothing: 60, home: 55, festival: 35 },
                    { month: "Aug", electronics: 80, clothing: 65, home: 60, festival: 70 },
                    { month: "Sep", electronics: 85, clothing: 70, home: 65, festival: 75 },
                    { month: "Oct", electronics: 90, clothing: 80, home: 70, festival: 85 },
                    { month: "Nov", electronics: 95, clothing: 85, home: 80, festival: 90 },
                    { month: "Dec", electronics: 100, clothing: 90, home: 85, festival: 60 },
                  ]}
                  categories={["electronics", "clothing", "home", "festival"]}
                  index="month"
                  valueFormatter={(value) => `${value}%`}
                  colors={["blue", "orange", "green", "purple"]}
                  yAxisWidth={48}
                />
                <p className="text-xs text-center text-gray-400 mt-2">
                  Seasonal Category Performance Throughout the Year
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Advanced Analytics Dialog */}
      <Dialog open={isAnalyticsDialogOpen} onOpenChange={setIsAnalyticsDialogOpen}>
        <DialogContent className="max-w-4xl card-3d border-orange-500/20 bg-gradient-to-br from-gray-900 to-black">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-orange-300">Advanced Analytics</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4 border border-orange-500/20 bg-gradient-to-br from-gray-800 to-gray-900">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-lg text-orange-300">Sales Performance</CardTitle>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <LineChart
                    className="h-64"
                    data={[
                      { month: "Jan", actual: 45000, target: 43000, lastYear: 40000 },
                      { month: "Feb", actual: 52000, target: 48000, lastYear: 46000 },
                      { month: "Mar", actual: 49000, target: 51000, lastYear: 44000 },
                      { month: "Apr", actual: 63000, target: 54000, lastYear: 50000 },
                      { month: "May", actual: 58000, target: 56000, lastYear: 52000 },
                      { month: "Jun", actual: 71000, target: 58000, lastYear: 55000 },
                    ]}
                    categories={["actual", "target", "lastYear"]}
                    index="month"
                    valueFormatter={(value) => `₹${value.toLocaleString()}`}
                    colors={["orange", "green", "gray"]}
                    yAxisWidth={60}
                  />
                </CardContent>
              </Card>
              
              <Card className="p-4 border border-orange-500/20 bg-gradient-to-br from-gray-800 to-gray-900">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-lg text-orange-300">Category Distribution</CardTitle>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <PieChart
                    className="h-64"
                    data={[
                      { name: "Online", value: 63 },
                      { name: "In-store", value: 27 },
                      { name: "Wholesale", value: 10 },
                    ]}
                    category="value"
                    index="name"
                    valueFormatter={(value) => `${value}%`}
                    colors={["orange", "amber", "yellow"]}
                  />
                </CardContent>
              </Card>
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setIsAnalyticsDialogOpen(false)} 
                className="btn-futuristic"
              >
                Close
              </Button>
              <div className="space-x-2">
                <Button 
                  variant="outline" 
                  onClick={handleNavigateToMLInsights}
                  className="btn-futuristic"
                >
                  ML Insights
                </Button>
                <Button 
                  onClick={handleNavigateToChatbot}
                  className="bg-orange-600 hover:bg-orange-700 text-white"
                >
                  Ask AI Assistant
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
