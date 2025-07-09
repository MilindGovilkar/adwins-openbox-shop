import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Globe, Users, Zap, Heart } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Globe, value: "1000+", label: "Products Available" },
    { icon: Users, value: "5000+", label: "Happy Customers" },
    { icon: Zap, value: "99%", label: "Customer Satisfaction" },
    { icon: Heart, value: "24/7", label: "Customer Support" }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div className="space-y-8">
            <div>
              <Badge variant="outline" className="mb-4">
                About Adwins.in
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Your Digital Commerce
                <span className="block text-primary">Partner</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At Adwins.in, we revolutionize online shopping by offering all types of products 
                through trusted digital channels. Our commitment to quality, transparency, and 
                customer satisfaction sets us apart in the e-commerce landscape.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With our unique "COD with Open Box" feature, we ensure complete transparency 
                and build trust with every transaction. Every product is hand-picked for quality, 
                and we maintain the highest standards across all our seller partnerships.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">
                Our Commitment
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">Quality products at competitive prices</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">Transparent business practices</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">Exceptional customer service</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">Secure and reliable transactions</span>
                </li>
              </ul>
            </div>

            <Button size="lg" className="bg-gradient-primary text-white shadow-glow hover:shadow-soft">
              Learn More About Us
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;