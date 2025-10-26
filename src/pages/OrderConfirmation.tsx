import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2 } from "lucide-react";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      const { data } = await supabase.from("orders").select("*").eq("id", orderId).single();
      if (data) setOrder(data);
    };
    fetchOrder();
  }, [orderId]);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardContent className="p-8 text-center space-y-6">
            <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto" />
            <h1 className="text-4xl font-bold">Order Confirmed!</h1>
            <p className="text-xl text-muted-foreground">
              Thank you for your order, {order.customer_name}!
            </p>
            
            <div className="bg-secondary p-6 rounded-lg space-y-2">
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="text-2xl font-mono font-bold">{order.id.slice(0, 8).toUpperCase()}</p>
            </div>

            <div className="text-left space-y-2">
              <h3 className="font-semibold text-lg">Order Details</h3>
              <div className="space-y-1 text-muted-foreground">
                <p><strong>Total:</strong> ${order.total_amount.toFixed(2)}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Email:</strong> {order.email}</p>
                <p><strong>Delivery Address:</strong> {order.address}, {order.city} {order.postal_code}</p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              A confirmation email has been sent to {order.email}
            </p>

            <div className="flex gap-4 pt-4">
              <Link to="/products" className="flex-1">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
              <Link to="/" className="flex-1">
                <Button className="w-full">
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderConfirmation;
