
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Phone, Mail } from "lucide-react";

const SuppliersPage = () => {
  // Sample suppliers data
  const suppliers = [
    { id: 1, name: "TextilePro Industries", contact: "Rajesh Kumar", email: "rajesh@textilepro.com", phone: "+91-98765-43210", category: "Clothing", status: "Active" },
    { id: 2, name: "TechGadgets Ltd", contact: "Priya Sharma", email: "priya@techgadgets.com", phone: "+91-87654-32109", category: "Electronics", status: "Active" },
    { id: 3, name: "HomeDecor Solutions", contact: "Ankit Patel", email: "ankit@homedecor.com", phone: "+91-76543-21098", category: "Home Goods", status: "Inactive" },
    { id: 4, name: "FashionFirst Inc", contact: "Meera Joshi", email: "meera@fashionfirst.com", phone: "+91-65432-10987", category: "Clothing", status: "Active" },
    { id: 5, name: "CosmeticsCo", contact: "Vikram Singh", email: "vikram@cosmeticsco.com", phone: "+91-54321-09876", category: "Beauty", status: "Active" },
  ];

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Supplier Management</h1>
          <Badge variant="outline" className="px-3 py-1 text-sm">Total Suppliers: {suppliers.length}</Badge>
        </div>

        <div className="grid gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Suppliers Overview</CardTitle>
              <CardDescription>Manage your supplier relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supplier Name</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Contact Information</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell className="font-medium">{supplier.name}</TableCell>
                      <TableCell className="flex items-center gap-2">
                        <Users size={16} />
                        {supplier.contact}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center gap-1 text-xs">
                            <Mail size={12} />
                            {supplier.email}
                          </div>
                          <div className="flex items-center gap-1 text-xs">
                            <Phone size={12} />
                            {supplier.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{supplier.category}</TableCell>
                      <TableCell>
                        <Badge variant={supplier.status === "Active" ? "default" : "secondary"}>
                          {supplier.status}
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

export default SuppliersPage;
