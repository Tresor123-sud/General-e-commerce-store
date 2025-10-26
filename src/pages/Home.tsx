import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, Shield, CreditCard } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/hero-shoes.jpg";
import productRunning1 from "@/assets/product-running-1.jpg";
import productCasual1 from "@/assets/product-casual-1.jpg";
import productTraining1 from "@/assets/product-training-1.jpg";
import productLifestyle1 from "@/assets/product-lifestyle-1.jpg";
import productRunning2 from "@/assets/product-running-2.jpg";
import productCasual2 from "@/assets/product-casual-2.jpg";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);

  const imageMap: Record<string, string> = {
    "Air Runner Pro": productRunning1,
    "Classic Leather Sneaker": productCasual1,
    "Sport Training Shoe": productTraining1,
    "Urban Street Style": productLifestyle1,
    "Performance Elite": productRunning2,
    "Comfort Walk Plus": productCasual2,
  };

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("featured", true)
        .limit(3);
      if (data) setFeaturedProducts(data);
    };
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[600px] flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container mx-auto px-4 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Step Into Your Best
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Premium footwear designed for performance, style, and comfort
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <Button size="lg" className="text-lg px-8">
                Shop Now <ArrowRight className="ml-2" />
              </Button>
            </Link>
            <Link to="/delivery">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 backdrop-blur">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-muted-foreground">On orders over $100</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guarantee</h3>
              <p className="text-muted-foreground">Premium materials only</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-muted-foreground">100% secure transactions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-xl text-muted-foreground">Discover our most popular shoes</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                image={imageMap[product.name] || product.image_url}
                featured={product.featured}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg" variant="outline">
                View All Products <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">About ShoeStore</h2>
            <p className="text-lg text-muted-foreground mb-6">
              We're passionate about providing premium footwear that combines style, comfort, and performance. 
              With over 10 years of experience in the industry, we carefully curate each product to ensure 
              the highest quality for our customers.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're an athlete, a fashion enthusiast, or simply looking for comfortable everyday shoes, 
              we have something perfect for you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
