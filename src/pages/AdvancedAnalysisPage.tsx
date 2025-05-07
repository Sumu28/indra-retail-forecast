import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { AreaChart, BarChart, PieChart } from "@/components/ui/chart";
import { CalendarIcon, Download, BarChart3, PieChart as PieChartIcon, TrendingUp } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Sidebar from "@/components/layout/Sidebar";

// Sample data for charts
const salesData = [
  { name: "Jan", Sales: 4000, Target: 2400 },
  { name: "Feb", Sales: 3000, Target: 2800 },
  { name: "Mar", Sales: 2000, Target: 2800 },
  { name: "Apr", Sales: 2780, Target: 3000 },
  { name: "May", Sales: 1890, Target: 3000 },
  { name: "Jun", Sales: 2390, Target: 3200 },
  { name: "Jul", Sales: 3490, Target: 3400 },
  { name: "Aug", Sales: 4000, Target: 3600 },
  { name: "Sept", Sales: 5000, Target: 3800 },
  { name: "Oct", Sales: 6000, Target: 4000 },
  { name: "Nov", Sales: 7000, Target: 4200 },
  { name: "Dec", Sales: 9000, Target: 4400 },
];

const categoryData = [
  { name: "Electronics", value: 35 },
  { name: "Clothing", value: 25 },
  { name: "Food", value: 20 },
  { name: "Home Decor", value: 12 },
  { name: "Beauty", value: 8 },
];

const productPerformanceData = [
  { name: "Smart Phone", sales: 12000, growth: 24 },
  { name: "Traditional Kurta", sales: 8000, growth: 18 },
  { name: "Diwali Lights", sales: 7500, growth: 42 },
  { name: "Bluetooth Speaker", sales: 6200, growth: 14 },
  { name: "Spice Set", sales: 5800, growth: 8 },
];

const AdvancedAnalysisPage = () => {
  return (
    <div className="flex min-h-screen">
      <div className="fixed inset-y-0 left-0 w-64 border-r border-border bg-card z-10">
        <Sidebar />
      </div>
      <div className="ml-64 flex-1">
        <div className="container mx-auto p-6">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Advanced Analysis</h1>
                <p className="text-muted-foreground">
                  Detailed performance metrics and ML-powered insights
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Select defaultValue="current">
                  <SelectTrigger className="w-[180px]">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">Current Month</SelectItem>
                    <SelectItem value="previous">Previous Month</SelectItem>
                    <SelectItem value="quarter">Current Quarter</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                    <SelectItem value="custom">Custom Period</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-orange-100 to-orange-50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-medium text-orange-800">Total Sales</CardTitle>
                  <CardDescription className="text-orange-600">Year-to-date performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-900">₹45,23,789</div>
                  <div className="flex items-center mt-1">
                    <Badge className="bg-green-600">+24%</Badge>
                    <span className="text-xs text-muted-foreground ml-2">from last year</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-100 to-purple-50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-medium text-purple-800">Festival Impact</CardTitle>
                  <CardDescription className="text-purple-600">Diwali season forecast</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-900">+86%</div>
                  <div className="flex items-center mt-1">
                    <Badge className="bg-purple-600">High confidence</Badge>
                    <span className="text-xs text-muted-foreground ml-2">ML prediction</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-blue-100 to-blue-50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-medium text-blue-800">Inventory Health</CardTitle>
                  <CardDescription className="text-blue-600">Current optimization level</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-900">84%</div>
                  <div className="flex items-center mt-1">
                    <Badge className="bg-yellow-500">Attention needed</Badge>
                    <span className="text-xs text-muted-foreground ml-2">18 products below threshold</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Tabs defaultValue="sales" className="w-full">
              <TabsList className="grid grid-cols-3 mb-6">
                <TabsTrigger value="sales" className="flex items-center">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  <span>Sales Performance</span>
                </TabsTrigger>
                <TabsTrigger value="categories" className="flex items-center">
                  <PieChartIcon className="h-4 w-4 mr-2" />
                  <span>Category Analysis</span>
                </TabsTrigger>
                <TabsTrigger value="trends" className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  <span>Trend Forecasting</span>
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="sales" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Sales Performance vs Target</CardTitle>
                    <CardDescription>
                      Monthly comparison of actual sales against targets with ML-based projections
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="h-[400px]">
                    <AreaChart
                      data={salesData}
                      index="name"
                      categories={["Sales", "Target"]}
                      colors={["orange", "blue"]}
                      valueFormatter={(value) => `₹${value.toLocaleString()}`}
                      yAxisWidth={60}
                      className="h-full w-full"
                    />
                  </CardContent>
                </Card>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Top Performing Products</CardTitle>
                      <CardDescription>
                        Products with highest sales volume and growth
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                      <BarChart
                        data={productPerformanceData}
                        index="name"
                        categories={["sales"]}
                        colors={["orange"]}
                        valueFormatter={(value) => `₹${value.toLocaleString()}`}
                        yAxisWidth={65}
                        className="h-full w-full"
                      />
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>Growth by Category</CardTitle>
                      <CardDescription>
                        Year-over-year growth percentage by category
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-center justify-center">
                      <PieChart
                        data={categoryData}
                        index="name"
                        categories={["value"]}
                        colors={["orange", "amber", "yellow", "lime", "green"]}
                        valueFormatter={(value) => `${value}%`}
                        className="h-full max-h-[250px]"
                      />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="categories">
                <Card>
                  <CardHeader>
                    <CardTitle>Category Breakdown Analysis</CardTitle>
                    <CardDescription>
                      Detailed performance metrics by product category
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">Select the Categories tab to see detailed category analysis</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="trends">
                <Card>
                  <CardHeader>
                    <CardTitle>ML-Powered Trend Forecasting</CardTitle>
                    <CardDescription>
                      Predictive analytics for future sales and inventory needs
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">Select the Trends tab to see ML forecasts</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedAnalysisPage;
