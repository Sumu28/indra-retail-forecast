
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Package, TrendingUp, ShoppingCart } from "lucide-react";

const OrdersPage = () => {
  // Sample orders data
  const orders = [
    { id: "ORD-2023-1001", customer: "Rajesh Kumar", date: "2023-05-01", items: 4, total: 12500, status: "Delivered" },
    { id: "ORD-2023-1002", customer: "Priya Singh", date: "2023-05-02", items: 2, total: 5600, status: "Processing" },
    { id: "ORD-2023-1003", customer: "Amit Sharma", date: "2023-05-02", items: 1, total: 3200, status: "Shipped" },
    { id: "ORD-2023-1004", customer: "Neha Gupta", date: "2023-05-03", items: 3, total: 8700, status: "Pending Payment" },
    { id: "ORD-2023-1005", customer: "Vikram Patel", date: "2023-05-03", items: 5, total: 15800, status: "Delivered" },
    { id: "ORD-2023-1006", customer: "Suman Joshi", date: "2023-05-04", items: 2, total: 6400, status: "Cancelled" },
  ];

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Order Management</h1>
          <div className="flex gap-2">
            <Badge variant="outline" className="px-3 py-1 text-sm flex items-center gap-1">
              <ShoppingCart size={14} /> Total Orders: 256
            </Badge>
            <Badge variant="outline" className="px-3 py-1 text-sm flex items-center gap-1">
              <TrendingUp size={14} /> Monthly Growth: 23%
            </Badge>
          </div>
        </div>

        <div className="grid gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Manage and track customer orders</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>₹{order.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={
                          order.status === "Delivered" ? "default" : 
                          order.status === "Processing" || order.status === "Shipped" ? "secondary" : 
                          order.status === "Cancelled" ? "destructive" :
                          "outline"
                        }>
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default OrdersPage;
