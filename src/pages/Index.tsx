import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, BarChart, Calendar, Plus } from "lucide-react";
import DailyReport from "@/components/DailyReport";
import MonthlyReport from "@/components/MonthlyReport";
import AddPurchase from "@/components/AddPurchase";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary text-primary-foreground shadow-elevated">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <Zap className="h-8 w-8" />
            <div>
              <h1 className="text-3xl font-bold">ElectroShop POS</h1>
              <p className="text-primary-foreground/80">Professional Electronics Store Management</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="daily" className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Daily Report</span>
            </TabsTrigger>
            <TabsTrigger value="monthly" className="flex items-center space-x-2">
              <BarChart className="h-4 w-4" />
              <span>Monthly Report</span>
            </TabsTrigger>
            <TabsTrigger value="add" className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Sale</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-6">
            <DailyReport />
          </TabsContent>

          <TabsContent value="monthly" className="space-y-6">
            <MonthlyReport />
          </TabsContent>

          <TabsContent value="add" className="space-y-6">
            <div className="max-w-md mx-auto">
              <AddPurchase />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
