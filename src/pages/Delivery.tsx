import { Truck, Package, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Delivery = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Delivery Information</h1>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Truck className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
                    <p className="text-muted-foreground">
                      We offer free standard shipping on all orders over $100. For orders under $100, 
                      a flat shipping fee of $9.99 applies.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Delivery Times</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li><strong>Standard Delivery:</strong> 5-7 business days</li>
                      <li><strong>Express Delivery:</strong> 2-3 business days (additional fee)</li>
                      <li><strong>Next Day Delivery:</strong> Order before 2 PM for next day delivery (additional fee)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Delivery Zones</h3>
                    <p className="text-muted-foreground mb-3">
                      We currently deliver to the following areas:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>United States (all 50 states)</li>
                      <li>Canada</li>
                      <li>European Union countries</li>
                      <li>United Kingdom</li>
                      <li>Australia and New Zealand</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Order Tracking</h3>
                    <p className="text-muted-foreground">
                      Once your order is dispatched, you'll receive a tracking number via email. 
                      You can use this number to track your package in real-time until it reaches your doorstep.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Returns & Exchanges</h3>
                <p className="text-muted-foreground mb-3">
                  We want you to be completely satisfied with your purchase. If you're not happy with 
                  your order, you can return it within 30 days for a full refund or exchange.
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Items must be unworn and in original packaging</li>
                  <li>Include the original receipt or proof of purchase</li>
                  <li>Return shipping is free for defective items</li>
                  <li>Exchanges are processed within 3-5 business days</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
