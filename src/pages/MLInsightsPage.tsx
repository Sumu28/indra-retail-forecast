
import React, { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LineChart, BarChart } from "@/components/ui/chart";
import { ChevronRight, BarChart as BarChartIcon, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const MLInsightsPage = () => {
  const [isAdvancedAnalysisOpen, setIsAdvancedAnalysisOpen] = useState(false);
  const [analysisTimePeriod, setAnalysisTimePeriod] = useState("last30");

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">ML Insights</h1>
            <p className="text-muted-foreground">
              Machine learning powered inventory insights and trend analysis
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="last30" value={analysisTimePeriod} onValueChange={setAnalysisTimePeriod}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last7">Last 7 days</SelectItem>
                <SelectItem value="last30">Last 30 days</SelectItem>
                <SelectItem value="last90">Last 90 days</SelectItem>
                <SelectItem value="last365">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => setIsAdvancedAnalysisOpen(true)}>
              <Search className="mr-2 h-4 w-4" />
              Advanced Analysis
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">ML Model Accuracy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">87%</div>
              <Progress value={87} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">
                Based on last 12 months of predictions vs actual
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Data Source Coverage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">4</div>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Amazon</Badge>
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Flipkart</Badge>
                <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200">Myntra</Badge>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Local</Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                3.2M+ products analyzed
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Trend Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-500">+24%</div>
              <p className="text-sm mt-2">
                Projected growth in festival wear category
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Recommended to increase stock by 30%
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="prediction">
          <TabsList>
            <TabsTrigger value="prediction">Sales Prediction</TabsTrigger>
            <TabsTrigger value="insights">Category Insights</TabsTrigger>
            <TabsTrigger value="seasonal">Seasonal Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="prediction" className="space-y-4">
            <Card className="p-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-1">Sales Prediction Model</h2>
                <p className="text-sm text-muted-foreground">
                  Machine learning predictions for the next 6 months based on historical data and market trends
                </p>
              </div>

              <LineChart
                className="h-80"
                data={[
                  { month: "Jun", actual: 452000, predicted: 452000 },
                  { month: "Jul", actual: 468000, predicted: 458000 },
                  { month: "Aug", actual: 490000, predicted: 485000 },
                  { month: "Sep", actual: 520000, predicted: 510000 },
                  { month: "Oct", actual: 610000, predicted: 625000 },
                  { month: "Nov", actual: null, predicted: 780000 },
                  { month: "Dec", actual: null, predicted: 840000 },
                  { month: "Jan", actual: null, predicted: 720000 },
                  { month: "Feb", actual: null, predicted: 680000 },
                  { month: "Mar", actual: null, predicted: 710000 },
                ]}
                index="month"
                categories={["actual", "predicted"]}
                colors={["indigo", "orange"]}
                valueFormatter={(value) => `₹${(value/1000).toFixed(0)}K`}
                yAxisWidth={68}
              />

              <div className="grid gap-6 mt-8 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="text-sm font-medium">Confidence Level</div>
                  <div className="text-2xl font-bold text-primary">High (92%)</div>
                  <p className="text-xs text-muted-foreground">
                    Based on 3+ years of sales data
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Upcoming Peak</div>
                  <div className="text-2xl font-bold text-orange-500">Diwali Season</div>
                  <p className="text-xs text-muted-foreground">
                    Expected 86% increase in sales
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Model Features</div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Historical Sales</Badge>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Seasonal Index</Badge>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Festival Calendar</Badge>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Market Trends</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Top Growing Categories</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Growth</th>
                        <th>Confidence</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Festive Wear</td>
                        <td className="text-green-600">+24%</td>
                        <td>92%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>Home Decor</td>
                        <td className="text-green-600">+18%</td>
                        <td>89%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>Electronics</td>
                        <td className="text-green-600">+12%</td>
                        <td>86%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>Beauty Products</td>
                        <td className="text-green-600">+9%</td>
                        <td>84%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Declining Categories</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Decline</th>
                        <th>Confidence</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Winter Clothing</td>
                        <td className="text-red-600">-8%</td>
                        <td>81%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>Office Supplies</td>
                        <td className="text-red-600">-6%</td>
                        <td>78%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>Sports Equipment</td>
                        <td className="text-red-600">-4%</td>
                        <td>72%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>Kitchenware</td>
                        <td className="text-red-600">-3%</td>
                        <td>68%</td>
                        <td>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-primary">
                            Details <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <Card className="p-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-1">Category Performance Analytics</h2>
                <p className="text-sm text-muted-foreground">
                  ML analysis of product categories with forecasted performance
                </p>
              </div>

              <BarChart
                className="h-80"
                data={[
                  { category: "Electronics", performance: 65, forecast: 72 },
                  { category: "Clothing", performance: 78, forecast: 85 },
                  { category: "Home Decor", performance: 62, forecast: 74 },
                  { category: "Beauty", performance: 58, forecast: 61 },
                  { category: "Kitchenware", performance: 52, forecast: 48 },
                  { category: "Sports", performance: 48, forecast: 45 },
                  { category: "Books", performance: 42, forecast: 40 },
                ]}
                index="category"
                categories={["performance", "forecast"]}
                colors={["indigo", "orange"]}
                valueFormatter={(value) => `${value}%`}
                yAxisWidth={48}
              />

              <div className="grid gap-6 mt-8 md:grid-cols-2">
                <Card className="p-4 border border-orange-100">
                  <h3 className="text-lg font-medium text-orange-800">Product Association Analysis</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Products frequently purchased together based on ML pattern recognition
                  </p>
                  <ul className="mt-4 space-y-3">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-primary mr-2"></span>
                      <span className="flex-1">Traditional Kurta Sets + Jewelry (64%)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-primary mr-2"></span>
                      <span className="flex-1">Smartphones + Phone Cases (58%)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-primary mr-2"></span>
                      <span className="flex-1">Festival Decor + Lighting Sets (52%)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-primary mr-2"></span>
                      <span className="flex-1">Kitchen Appliances + Cookware Sets (48%)</span>
                    </li>
                  </ul>
                  <Button className="mt-4 w-full" variant="outline">
                    View Complete Analysis
                  </Button>
                </Card>

                <Card className="p-4 border border-blue-100">
                  <h3 className="text-lg font-medium text-blue-800">Regional Insights</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    ML detected regional preference patterns across India
                  </p>
                  <ul className="mt-4 space-y-3">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-blue-600 mr-2"></span>
                      <span className="flex-1">North: Higher demand for winter clothing (+24%)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-blue-600 mr-2"></span>
                      <span className="flex-1">South: Premium electronics outperform (+18%)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-blue-600 mr-2"></span>
                      <span className="flex-1">West: Traditional wear demand peaks earlier</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-blue-600 mr-2"></span>
                      <span className="flex-1">East: Home decor shows higher growth (+15%)</span>
                    </li>
                  </ul>
                  <Button className="mt-4 w-full" variant="outline">
                    Regional Dashboard
                  </Button>
                </Card>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="seasonal" className="space-y-4">
            <Card className="p-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-1">Indian Festival Impact Analysis</h2>
                <p className="text-sm text-muted-foreground">
                  ML predictions for upcoming festivals and their impact on inventory
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-100">
                  <h3 className="text-lg font-medium text-orange-800">Diwali Season</h3>
                  <div className="mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sales Impact</span>
                      <span className="font-bold text-orange-600">+86%</span>
                    </div>
                    <Progress value={86} className="mt-1 bg-orange-100" />
                  </div>
                  <div className="mt-3 space-y-1">
                    <p className="text-sm font-medium">Key Product Categories:</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-orange-100 text-orange-800 border-orange-200">Lights & Decor (+124%)</Badge>
                      <Badge className="bg-orange-100 text-orange-800 border-orange-200">Gift Sets (+98%)</Badge>
                      <Badge className="bg-orange-100 text-orange-800 border-orange-200">Traditional Wear (+92%)</Badge>
                      <Badge className="bg-orange-100 text-orange-800 border-orange-200">Sweets & Snacks (+86%)</Badge>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-medium">ML Recommendation:</p>
                    <p className="text-sm mt-1">Increase inventory by 130% for lights & decor, 90% for gift sets, and 80% for traditional wear at least 6 weeks before Diwali.</p>
                  </div>
                  <Button className="mt-4 w-full" variant="secondary">
                    Diwali Preparation Plan
                  </Button>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-red-50 to-pink-50 border-red-100">
                  <h3 className="text-lg font-medium text-red-800">Wedding Season</h3>
                  <div className="mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sales Impact</span>
                      <span className="font-bold text-red-600">+64%</span>
                    </div>
                    <Progress value={64} className="mt-1 bg-red-100" />
                  </div>
                  <div className="mt-3 space-y-1">
                    <p className="text-sm font-medium">Key Product Categories:</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-red-100 text-red-800 border-red-200">Jewelry (+92%)</Badge>
                      <Badge className="bg-red-100 text-red-800 border-red-200">Formal Wear (+78%)</Badge>
                      <Badge className="bg-red-100 text-red-800 border-red-200">Beauty Products (+58%)</Badge>
                      <Badge className="bg-red-100 text-red-800 border-red-200">Home Goods (+52%)</Badge>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-medium">ML Recommendation:</p>
                    <p className="text-sm mt-1">Increase premium jewelry stock by 90% and formal wear by 70%. Create wedding bundle promotions for higher ticket sales.</p>
                  </div>
                  <Button className="mt-4 w-full" variant="secondary">
                    Wedding Season Strategy
                  </Button>
                </Card>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-medium mb-4">Year-Round Festival Impact Calendar</h3>
                <div className="relative overflow-x-auto">
                  <table className="w-full text-sm text-left data-table">
                    <thead>
                      <tr>
                        <th>Festival</th>
                        <th>Date Range</th>
                        <th>Sales Impact</th>
                        <th>Top Categories</th>
                        <th>Lead Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Holi</td>
                        <td>March 2025</td>
                        <td className="text-green-600">+42%</td>
                        <td>Colors, White Clothing, Water Guns</td>
                        <td>4 weeks</td>
                      </tr>
                      <tr>
                        <td>Raksha Bandhan</td>
                        <td>August 2025</td>
                        <td className="text-green-600">+38%</td>
                        <td>Gift Sets, Sweets, Traditional Items</td>
                        <td>3 weeks</td>
                      </tr>
                      <tr>
                        <td>Navratri</td>
                        <td>October 2025</td>
                        <td className="text-green-600">+56%</td>
                        <td>Traditional Wear, Decoration, Gifts</td>
                        <td>5 weeks</td>
                      </tr>
                      <tr>
                        <td>Diwali</td>
                        <td>November 2025</td>
                        <td className="text-green-600">+86%</td>
                        <td>Lights, Decor, Gifts, Clothing</td>
                        <td>6 weeks</td>
                      </tr>
                      <tr>
                        <td>Christmas</td>
                        <td>December 2025</td>
                        <td className="text-green-600">+34%</td>
                        <td>Decorations, Gift Items, Baking Goods</td>
                        <td>4 weeks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Model Performance Metrics</h2>
              <p className="text-sm text-muted-foreground">
                Monitoring and evaluation of ML model performance
              </p>
            </div>
            <Button variant="outline">
              <BarChartIcon className="mr-2 h-4 w-4" />
              Advanced Metrics
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            <Card className="p-4">
              <h4 className="text-sm font-medium">Accuracy</h4>
              <div className="mt-2 text-2xl font-bold">87%</div>
              <Progress value={87} className="mt-2" />
            </Card>
            <Card className="p-4">
              <h4 className="text-sm font-medium">Precision</h4>
              <div className="mt-2 text-2xl font-bold">84%</div>
              <Progress value={84} className="mt-2" />
            </Card>
            <Card className="p-4">
              <h4 className="text-sm font-medium">Recall</h4>
              <div className="mt-2 text-2xl font-bold">82%</div>
              <Progress value={82} className="mt-2" />
            </Card>
            <Card className="p-4">
              <h4 className="text-sm font-medium">F1 Score</h4>
              <div className="mt-2 text-2xl font-bold">83%</div>
              <Progress value={83} className="mt-2" />
            </Card>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium">Training Data Sources</h3>
              <Badge variant="outline" className="bg-blue-50 text-blue-700">25M+ Records</Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="p-4 bg-card border rounded-lg">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Amazon</h4>
                  <Badge variant="outline">8.6M records</Badge>
                </div>
                <Progress value={72} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">72% contribution</p>
              </div>
              <div className="p-4 bg-card border rounded-lg">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Flipkart</h4>
                  <Badge variant="outline">7.2M records</Badge>
                </div>
                <Progress value={64} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">64% contribution</p>
              </div>
              <div className="p-4 bg-card border rounded-lg">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Myntra</h4>
                  <Badge variant="outline">5.8M records</Badge>
                </div>
                <Progress value={52} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">52% contribution</p>
              </div>
              <div className="p-4 bg-card border rounded-lg">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Local Data</h4>
                  <Badge variant="outline">3.4M records</Badge>
                </div>
                <Progress value={38} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">38% contribution</p>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Advanced Analysis Dialog */}
        <Dialog open={isAdvancedAnalysisOpen} onOpenChange={setIsAdvancedAnalysisOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Advanced ML Analysis</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-100">
                  <h3 className="text-lg font-medium text-orange-800">Deep Learning Insights</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Neural network predictions based on {analysisTimePeriod === "last7" ? "weekly" : 
                                                      analysisTimePeriod === "last30" ? "monthly" : 
                                                      analysisTimePeriod === "last90" ? "quarterly" : "yearly"} data
                  </p>
                  <LineChart
                    className="h-48 mt-4"
                    data={[
                      { day: "Mon", actual: 65, predicted: 62 },
                      { day: "Tue", actual: 58, predicted: 60 },
                      { day: "Wed", actual: 75, predicted: 72 },
                      { day: "Thu", actual: 87, predicted: 83 },
                      { day: "Fri", actual: 92, predicted: 90 },
                      { day: "Sat", actual: 110, predicted: 105 },
                      { day: "Sun", actual: 98, predicted: 100 },
                    ]}
                    index="day"
                    categories={["actual", "predicted"]}
                    colors={["orange", "blue"]}
                    valueFormatter={(value) => `${value}%`}
                    yAxisWidth={48}
                  />
                </Card>

                <Card className="p-4 bg-gradient-to-br from-gray-800 to-gray-900 text-white border-gray-700">
                  <h3 className="text-lg font-medium">Stock Prediction Accuracy</h3>
                  <p className="text-sm opacity-80 mt-1">
                    Precision matrix for inventory forecasting
                  </p>
                  <div className="mt-4 space-y-4">
                    <div>
                      <div className="flex justify-between items-center text-sm">
                        <span>Electronics</span>
                        <span>94%</span>
                      </div>
                      <Progress value={94} className="mt-1 bg-black/20 h-2" indicatorClassName="bg-orange-500" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center text-sm">
                        <span>Clothing</span>
                        <span>87%</span>
                      </div>
                      <Progress value={87} className="mt-1 bg-black/20 h-2" indicatorClassName="bg-orange-500" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center text-sm">
                        <span>Home Decor</span>
                        <span>92%</span>
                      </div>
                      <Progress value={92} className="mt-1 bg-black/20 h-2" indicatorClassName="bg-orange-500" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center text-sm">
                        <span>Beauty</span>
                        <span>79%</span>
                      </div>
                      <Progress value={79} className="mt-1 bg-black/20 h-2" indicatorClassName="bg-orange-500" />
                    </div>
                  </div>
                </Card>
              </div>
              
              <Card className="p-4 border border-orange-200">
                <h3 className="text-lg font-medium text-orange-800">Cross-Category Pattern Analysis</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  ML-detected relationships between seemingly unrelated product categories
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-orange-100 flex items-center justify-center">
                      <span className="text-orange-600 font-bold text-xl">+76%</span>
                    </div>
                    <div>
                      <p className="font-medium">Electronics + Home Decor</p>
                      <p className="text-sm text-muted-foreground">Smart home technology purchases</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-orange-100 flex items-center justify-center">
                      <span className="text-orange-600 font-bold text-xl">+68%</span>
                    </div>
                    <div>
                      <p className="font-medium">Beauty + Clothing</p>
                      <p className="text-sm text-muted-foreground">Fashion-forward consumers</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-orange-100 flex items-center justify-center">
                      <span className="text-orange-600 font-bold text-xl">+54%</span>
                    </div>
                    <div>
                      <p className="font-medium">Kitchen + Fitness</p>
                      <p className="text-sm text-muted-foreground">Health-conscious shoppers</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-orange-100 flex items-center justify-center">
                      <span className="text-orange-600 font-bold text-xl">+42%</span>
                    </div>
                    <div>
                      <p className="font-medium">Books + Electronics</p>
                      <p className="text-sm text-muted-foreground">Tech-savvy readers</p>
                    </div>
                  </div>
                </div>
              </Card>
              
              <div className="flex justify-end">
                <Button onClick={() => setIsAdvancedAnalysisOpen(false)}>
                  Close Analysis
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
};

export default MLInsightsPage;
