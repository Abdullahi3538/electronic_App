import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AddPurchase = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !price || !quantity) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    const purchase = {
      name,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      date: new Date().toISOString(),
    };

    const existingPurchases = JSON.parse(localStorage.getItem("purchases") || "[]");
    const updatedPurchases = [...existingPurchases, purchase];
    localStorage.setItem("purchases", JSON.stringify(updatedPurchases));

    toast({
      title: "Success",
      description: `${name} added to sales records`,
    });

    // Reset form
    setName("");
    setPrice("");
    setQuantity("");
  };

  return (
    <Card className="w-full shadow-card">
      <CardHeader className="bg-gradient-primary text-primary-foreground">
        <div className="flex items-center space-x-2">
          <ShoppingCart className="h-6 w-6" />
          <CardTitle className="text-xl font-semibold">Add New Sale</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Item Name
            </Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter item name"
              className="w-full"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price" className="text-sm font-medium">
                Price ($)
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-sm font-medium">
                Quantity
              </Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="1"
                className="w-full"
              />
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Sale
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddPurchase;