
import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Warehouse, MapPin } from "lucide-react";

const WarehousePage = () => {
  // Sample warehouse data
  const warehouses = [
    { id: 1, name: "North Distribution Center", location: "Delhi, India", capacity: "10,000 sqft", utilization: 78, status: "Active" },
    { id: 2, name: "South Regional Warehouse", location: "Bangalore, India", capacity: "8,500 sqft", utilization: 92, status: "Active" },
    { id: 3, name: "East Storage Facility", location: "Kolkata, India", capacity: "7,200 sqft", utilization: 65, status: "Active" },
    { id: 4, name: "West Shipping Hub", location: "Mumbai, India", capacity: "12,000 sqft", utilization: 85, status: "Active" },
    { id: 5, name: "Central Fulfillment Center", location: "Indore, India", capacity: "9,300 sqft", utilization: 45, status: "Maintenance" },
  ];

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Warehouse Management</h1>
          <Badge variant="outline" className="px-3 py-1 text-sm">Total Warehouses: 5</Badge>
        </div>

        <div className="grid gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Warehouse Overview</CardTitle>
              <CardDescription>Manage your warehouse locations</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Warehouse Name</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Storage Capacity</TableHead>
                    <TableHead>Utilization</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {warehouses.map((warehouse) => (
                    <TableRow key={warehouse.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <Warehouse size={16} />
                        {warehouse.name}
                      </TableCell>
                      <TableCell className="flex items-center gap-1">
                        <MapPin size={14} />
                        {warehouse.location}
                      </TableCell>
                      <TableCell>{warehouse.capacity}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div 
                              className={`h-2.5 rounded-full ${
                                warehouse.utilization > 90 ? "bg-red-500" :
                                warehouse.utilization > 70 ? "bg-amber-500" : "bg-green-500"
                              }`} 
                              style={{ width: `${warehouse.utilization}%` }}
                            ></div>
                          </div>
                          <span className="text-xs">{warehouse.utilization}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={warehouse.status === "Active" ? "default" : "secondary"}>
                          {warehouse.status}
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

export default WarehousePage;
