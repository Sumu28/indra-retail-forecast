
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AreaChart, BarChart, LineChart, PieChart } from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUp, ArrowDown, Calendar, BarChart as BarChartIcon } from "lucide-react";

const salesData = [
  { month: "Jan", sales: 45000 },
  { month: "Feb", sales: 52000 },
  { month: "Mar", sales: 49000 },
  { month: "Apr", sales: 63000 },
  { month: "May", sales: 58000 },
  { month: "Jun", sales: 71000 },
];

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
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your inventory.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-9">
            <Calendar className="mr-2 h-4 w-4" />
            May 5, 2025
          </Button>
          <Button size="sm" className="h-9">
            <BarChartIcon className="mr-2 h-4 w-4" />
            Analytics
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">₹4,35,892</div>
              <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 hover:text-green-500">
                <ArrowUp className="mr-1 h-4 w-4" />
                12%
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Compared to last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Products in Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">3,758</div>
              <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 hover:text-amber-500">
                <ArrowDown className="mr-1 h-4 w-4" />
                3%
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              18 products below threshold
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">48</div>
              <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 hover:text-green-500">
                <ArrowUp className="mr-1 h-4 w-4" />
                8%
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              12 require urgent attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Suppliers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">74</div>
              <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 hover:text-blue-500">
                +2
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              5 pending applications
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-6">
        <Card className="md:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Sales Overview</CardTitle>
              <p className="text-sm text-muted-foreground">
                Monthly revenue for the current year
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">Quarterly</Button>
              <Button variant="outline" size="sm">Monthly</Button>
              <Button size="sm">Weekly</Button>
            </div>
          </CardHeader>
          <CardContent>
            <AreaChart
              className="h-72"
              data={salesData}
              categories={["sales"]}
              index="month"
              valueFormatter={(value) => `₹${value.toLocaleString()}`}
              colors={["indigo"]}
              yAxisWidth={60}
            />
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Inventory Breakdown</CardTitle>
            <p className="text-sm text-muted-foreground">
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
              colors={["indigo", "cyan", "blue", "violet", "amber"]}
            />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="recent-products">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="recent-products">Recent Products</TabsTrigger>
            <TabsTrigger value="ml-insights">ML Insights</TabsTrigger>
            <TabsTrigger value="seasonal-trends">Seasonal Trends</TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        
        <TabsContent value="recent-products">
          <Card>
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
                      <td>{product.name}</td>
                      <td>{product.stock}</td>
                      <td>{product.price}</td>
                      <td>{product.category}</td>
                      <td>
                        {product.stock > 100 ? (
                          <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">
                            In Stock
                          </Badge>
                        ) : product.stock > 50 ? (
                          <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20">
                            Medium
                          </Badge>
                        ) : (
                          <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20">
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
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium">ML Predictions for Next Month</h3>
                <p className="text-sm text-muted-foreground">Based on historical data and seasonal trends</p>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="p-4 border border-indigo-100 bg-indigo-50/50">
                  <h4 className="font-medium text-indigo-800">Trending Categories</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-indigo-600 mr-2"></span>
                      Festive Clothing (+24%)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-indigo-500 mr-2"></span>
                      Home Decor (+18%)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-indigo-400 mr-2"></span>
                      Electronics (+12%)
                    </li>
                  </ul>
                </Card>

                <Card className="p-4 border border-amber-100 bg-amber-50/50">
                  <h4 className="font-medium text-amber-800">Stock Alerts</h4>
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

                <Card className="p-4 border border-green-100 bg-green-50/50">
                  <h4 className="font-medium text-green-800">Recommended Actions</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-green-600 mr-2"></span>
                      Increase Festive Stock by 30%
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                      Reorder Electronics (3 weeks)
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-green-400 mr-2"></span>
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
                  colors={["indigo", "orange"]}
                  yAxisWidth={48}
                />
                <p className="text-xs text-center text-muted-foreground mt-2">
                  Actual vs. Predicted Seasonal Demand (%)
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="seasonal-trends">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Upcoming Festival Impact</h3>
                <p className="text-sm text-muted-foreground">Predicted sales impact for upcoming Indian festivals</p>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-100">
                  <h4 className="font-medium text-orange-800">Diwali Season</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-orange-600">+86%</span></p>
                  <p className="text-xs text-muted-foreground mt-2">Stock up on: Lights, Decor, Gift Sets, Traditional Wear</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-red-50 to-pink-50 border-red-100">
                  <h4 className="font-medium text-red-800">Wedding Season</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-red-600">+64%</span></p>
                  <p className="text-xs text-muted-foreground mt-2">Stock up on: Jewelry, Formal Wear, Gifts, Home Goods</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
                  <h4 className="font-medium text-green-800">Holi</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-green-600">+42%</span></p>
                  <p className="text-xs text-muted-foreground mt-2">Stock up on: Colors, Water Guns, White Clothing, Sweets</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
                  <h4 className="font-medium text-blue-800">Back to School</h4>
                  <p className="text-sm mt-1">Expected sales increase: <span className="font-semibold text-blue-600">+38%</span></p>
                  <p className="text-xs text-muted-foreground mt-2">Stock up on: Stationery, Uniforms, Bags, Electronics</p>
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
                <p className="text-xs text-center text-muted-foreground mt-2">
                  Seasonal Category Performance Throughout the Year
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;
