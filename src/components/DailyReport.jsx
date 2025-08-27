import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, TrendingUp } from "lucide-react";

const DailyReport = () => {
  const [todayPurchases, setTodayPurchases] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const purchases = JSON.parse(localStorage.getItem("purchases") || "[]");
    const today = new Date().toDateString();
    
    const todayItems = purchases.filter((purchase) => {
      const purchaseDate = new Date(purchase.date).toDateString();
      return purchaseDate === today;
    });
    
    setTodayPurchases(todayItems);
    
    const total = todayItems.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
    setTotalAmount(total);
  }, []);

  return (
    <Card className="w-full shadow-card">
      <CardHeader className="bg-gradient-primary text-primary-foreground">
        <div className="flex items-center space-x-2">
          <CalendarDays className="h-6 w-6" />
          <CardTitle className="text-xl font-semibold">
            Daily Sales Report - {new Date().toLocaleDateString()}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {todayPurchases.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p className="text-lg">No sales recorded for today</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">
                      Item Name
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">
                      Price
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">
                      Quantity
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {todayPurchases.map((item, index) => (
                    <tr 
                      key={index} 
                      className="border-b border-border hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-3 px-4 text-foreground font-medium">
                        {item.name}
                      </td>
                      <td className="py-3 px-4 text-right text-tech-gray">
                        ${item.price.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-center text-tech-gray">
                        {item.quantity}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-foreground">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex items-center justify-between bg-gradient-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-success-green" />
                  <span className="text-lg font-semibold text-foreground">
                    Today's Total Sales:
                  </span>
                </div>
                <span className="text-2xl font-bold text-primary">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default DailyReport;