
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Calendar } from "lucide-react";

const OrdersPage = () => {
  // Sample orders data
  const orders = [
    { id: "ORD-2023-1001", customer: "Amit Verma", date: "2025-05-01", items: 3, total: "₹4,500", status: "Delivered" },
    { id: "ORD-2023-1002", customer: "Sneha Gupta", date: "2025-05-02", items: 1, total: "₹1,200", status: "Processing" },
    { id: "ORD-2023-1003", customer: "Rahul Singh", date: "2025-05-03", items: 2, total: "₹3,800", status: "Shipped" },
    { id: "ORD-2023-1004", customer: "Pooja Sharma", date: "2025-05-03", items: 5, total: "₹7,650", status: "Processing" },
    { id: "ORD-2023-1005", customer: "Karan Malhotra", date: "2025-05-04", items: 4, total: "₹5,200", status: "Pending" },
    { id: "ORD-2023-1006", customer: "Neha Kapoor", date: "2025-05-04", items: 2, total: "₹2,900", status: "Delivered" },
  ];

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Order Management</h1>
          <div className="flex gap-2">
            <Badge variant="outline" className="px-3 py-1 text-sm">Total Orders: 12</Badge>
            <Badge variant="secondary" className="px-3 py-1 text-sm">New Today: 3</Badge>
          </div>
        </div>

        <div className="grid gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Manage your customer orders</CardDescription>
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
                      <TableCell className="font-medium flex items-center gap-2">
                        <ShoppingCart size={16} />
                        {order.id}
                      </TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell className="flex items-center gap-1">
                        <Calendar size={14} />
                        {order.date}
                      </TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>{order.total}</TableCell>
                      <TableCell>
                        <Badge variant={
                          order.status === "Delivered" ? "default" :
                          order.status === "Shipped" ? "success" :
                          order.status === "Processing" ? "warning" : "secondary"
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
