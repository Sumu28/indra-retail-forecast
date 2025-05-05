
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Package, AlertCircle } from "lucide-react";

const InventoryPage = () => {
  // Sample inventory data
  const inventoryItems = [
    { id: 1, name: "Cotton T-shirt", sku: "TS-0012", category: "Clothing", stock: 124, status: "In Stock" },
    { id: 2, name: "Leather Wallet", sku: "AC-0045", category: "Accessories", stock: 43, status: "Low Stock" },
    { id: 3, name: "Wireless Headphones", sku: "EL-0098", category: "Electronics", stock: 78, status: "In Stock" },
    { id: 4, name: "Running Shoes", sku: "SH-0078", category: "Footwear", stock: 31, status: "Low Stock" },
    { id: 5, name: "Smartphone Case", sku: "EL-0102", category: "Electronics", stock: 0, status: "Out of Stock" },
    { id: 6, name: "Denim Jeans", sku: "CL-0034", category: "Clothing", stock: 89, status: "In Stock" },
  ];

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Inventory Management</h1>
          <div className="flex gap-2">
            <Badge variant="outline" className="px-3 py-1 text-sm">Total Items: 524</Badge>
            <Badge variant="destructive" className="px-3 py-1 text-sm flex items-center gap-1">
              <AlertCircle size={14} />
              Low Stock: 47
            </Badge>
          </div>
        </div>

        <div className="grid gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Inventory Overview</CardTitle>
              <CardDescription>Manage your product inventory</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Stock</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <Package size={16} />
                        {item.name}
                      </TableCell>
                      <TableCell>{item.sku}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell className="text-right">{item.stock}</TableCell>
                      <TableCell>
                        <Badge variant={
                          item.status === "In Stock" ? "default" : 
                          item.status === "Low Stock" ? "secondary" : 
                          "destructive"
                        }>
                          {item.status}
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

export default InventoryPage;
