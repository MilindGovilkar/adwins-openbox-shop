import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  RotateCcw, 
  Shield, 
  CreditCard, 
  Star, 
  TrendingUp 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Package,
      title: "COD (Cash on Delivery) with Open Box",
      description: "Inspect your products before payment. Complete transparency and trust.",
      highlight: true
    },
    {
      icon: RotateCcw,
      title: "7-Day Return Policy",
      description: "Not satisfied? Return within 7 days with no questions asked."
    },
    {
      icon: Shield,
      title: "Quality Sellers",
      description: "All our sellers are verified and maintain the highest quality standards."
    },
    {
      icon: CreditCard,
      title: "Minimal Processing Fees",
      description: "Maximum discounts on all products with transparent, minimal fees."
    },
    {
      icon: Star,
      title: "Hand-Picked Products",
      description: "Carefully curated selection ensuring only the best quality products."
    },
    {
      icon: TrendingUp,
      title: "Best Value Deals",
      description: "Competitive pricing with maximum savings on premium products."
    }
  ];

  return (
    <section className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Why Choose Adwins.in
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Trusted Features for
            <span className="block text-primary">Confident Shopping</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with our customer-first approach and commitment to quality.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index}
                className={`group hover:shadow-soft transition-all duration-300 hover:-translate-y-1 ${
                  feature.highlight ? 'ring-2 ring-primary/20 bg-gradient-primary text-white' : ''
                }`}
              >
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    feature.highlight 
                      ? 'bg-white/20 backdrop-blur-sm' 
                      : 'bg-primary/10 group-hover:bg-primary/20'
                  } transition-colors duration-300`}>
                    <IconComponent className={`w-8 h-8 ${
                      feature.highlight ? 'text-white' : 'text-primary'
                    }`} />
                  </div>
                  
                  <h3 className={`text-xl font-semibold mb-3 ${
                    feature.highlight ? 'text-white' : 'text-foreground'
                  }`}>
                    {feature.title}
                  </h3>
                  
                  <p className={`${
                    feature.highlight ? 'text-white/90' : 'text-muted-foreground'
                  } leading-relaxed`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;