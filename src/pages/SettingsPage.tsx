
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Settings, Info } from "lucide-react";

const SettingsPage = () => {
  return (
    <MainLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="data">Data &amp; Storage</TabsTrigger>
            <TabsTrigger value="api">API Access</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>
                  View and update your account details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Rahul Sharma" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" defaultValue="rahul.sharma@example.com" type="email" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" defaultValue="BharatStock Solutions" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="+91 98765 43210" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Save Changes</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
                <CardDescription>
                  Set your default viewing preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Currency Format</Label>
                    <RadioGroup defaultValue="inr" className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem id="inr" value="inr" />
                        <Label htmlFor="inr">Indian Rupee (₹)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem id="usd" value="usd" />
                        <Label htmlFor="usd">US Dollar ($)</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label>Date Format</Label>
                    <RadioGroup defaultValue="dmy" className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem id="dmy" value="dmy" />
                        <Label htmlFor="dmy">DD/MM/YYYY</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem id="mdy" value="mdy" />
                        <Label htmlFor="mdy">MM/DD/YYYY</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Save Preferences</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>
                  Choose how you want to be notified
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Email Notifications</Label>
                      <RadioGroup defaultValue="important" className="flex flex-col space-y-2">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem id="all-emails" value="all" />
                          <Label htmlFor="all-emails">All notifications</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem id="important-emails" value="important" />
                          <Label htmlFor="important-emails">Important only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem id="none-emails" value="none" />
                          <Label htmlFor="none-emails">None</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label>Push Notifications</Label>
                      <RadioGroup defaultValue="all" className="flex flex-col space-y-2">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem id="all-push" value="all" />
                          <Label htmlFor="all-push">All notifications</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem id="important-push" value="important" />
                          <Label htmlFor="important-push">Important only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem id="none-push" value="none" />
                          <Label htmlFor="none-push">None</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button>Update Notifications</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Data Usage</CardTitle>
                <CardDescription>
                  View your data usage and storage allocation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>ML Dataset Storage</Label>
                      <span className="text-sm">64.2 GB / 100 GB</span>
                    </div>
                    <Progress value={64} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Inventory Database</Label>
                      <span className="text-sm">28.5 GB / 50 GB</span>
                    </div>
                    <Progress value={57} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Media Files</Label>
                      <span className="text-sm">12.1 GB / 25 GB</span>
                    </div>
                    <Progress value={48} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>API Calls (This Month)</Label>
                      <span className="text-sm">784,251 / 1,000,000</span>
                    </div>
                    <Progress value={78} />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 mt-4 border-t">
                  <div className="flex items-center">
                    <Info className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Need more storage? <a href="#" className="underline">Upgrade your plan</a>
                    </span>
                  </div>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" size="sm">Export Data</Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                      <div className="space-y-2">
                        <h4 className="font-medium">Export Options</h4>
                        <p className="text-sm text-muted-foreground">
                          Choose a format to export your data
                        </p>
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" className="flex-1">CSV</Button>
                          <Button size="sm" className="flex-1">Excel</Button>
                          <Button size="sm" className="flex-1">JSON</Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>API Integration</CardTitle>
                <CardDescription>
                  Manage your API keys and access tokens
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="api-key">API Key</Label>
                    <div className="flex gap-2">
                      <Input
                        id="api-key"
                        value="••••••••••••••••••••••••••••••"
                        readOnly
                        className="font-mono"
                      />
                      <Button variant="outline">Copy</Button>
                      <Button variant="outline">Regenerate</Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="webhook-url">Webhook URL</Label>
                    <div className="flex gap-2">
                      <Input
                        id="webhook-url"
                        defaultValue="https://api.yourcompany.com/webhooks/bharatstock"
                      />
                      <Button>Save</Button>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t">
                    <h4 className="font-medium mb-2">Connected Services</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 border rounded-md">
                        <div className="flex items-center">
                          <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <span className="font-semibold text-blue-600">A</span>
                          </div>
                          <span>Amazon Marketplace</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                          Connected
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between p-2 border rounded-md">
                        <div className="flex items-center">
                          <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                            <span className="font-semibold text-yellow-600">F</span>
                          </div>
                          <span>Flipkart Seller Hub</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                          Connected
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between p-2 border rounded-md">
                        <div className="flex items-center">
                          <div className="h-8 w-8 bg-pink-100 rounded-full flex items-center justify-center mr-3">
                            <span className="font-semibold text-pink-600">M</span>
                          </div>
                          <span>Myntra Partner Program</span>
                        </div>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">
                          Auth Expired
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default SettingsPage;
