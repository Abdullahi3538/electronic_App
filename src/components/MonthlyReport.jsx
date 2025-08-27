import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, BarChart3 } from "lucide-react";

const MonthlyReport = () => {
  const [monthlyPurchases, setMonthlyPurchases] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const purchases = JSON.parse(localStorage.getItem("purchases") || "[]");
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyItems = purchases.filter((purchase) => {
      const purchaseDate = new Date(purchase.date);
      return (
        purchaseDate.getMonth() === currentMonth &&
        purchaseDate.getFullYear() === currentYear
      );
    });
    
    setMonthlyPurchases(monthlyItems);
    
    const total = monthlyItems.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
    setTotalAmount(total);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getMonthName = () => {
    return new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <Card className="w-full shadow-card">
      <CardHeader className="bg-gradient-primary text-primary-foreground">
        <div className="flex items-center space-x-2">
          <Calendar className="h-6 w-6" />
          <CardTitle className="text-xl font-semibold">
            Monthly Sales Report - {getMonthName()}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {monthlyPurchases.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p className="text-lg">No sales recorded for this month</p>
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
                    <th className="text-center py-3 px-4 font-semibold text-foreground">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyPurchases.map((item, index) => (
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
                      <td className="py-3 px-4 text-center text-tech-gray text-sm">
                        {formatDate(item.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex items-center justify-between bg-gradient-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-success-green" />
                  <span className="text-lg font-semibold text-foreground">
                    {getMonthName()} Total Sales:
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

export default MonthlyReport;