import { Badge } from "@/components/ui/badge";
import { Shield, Package, RotateCcw, CreditCard } from "lucide-react";

const Footer = () => {
  const features = [
    { icon: Package, text: "COD (Cash on Delivery) with Open Box" },
    { icon: RotateCcw, text: "7-Day Returns" },
    { icon: Shield, text: "Quality Assured" },
    { icon: CreditCard, text: "Minimal Fees" }
  ];

  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary-glow to-accent bg-clip-text text-transparent">
              ADWINS.IN
            </h3>
            <p className="text-white/80 leading-relaxed">
              Your trusted partner for quality products across all digital channels. 
              We bring transparency, trust, and excellent service to online shopping.
            </p>
            <div className="flex flex-wrap gap-2">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Badge key={index} variant="secondary" className="bg-white/10 text-white/90 border-white/20">
                    <IconComponent className="w-3 h-3 mr-1" />
                    {feature.text}
                  </Badge>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Products</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Return Policy</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold">Get In Touch</h4>
            <div className="space-y-4">
              <div>
                <p className="text-white/60 text-sm">Email</p>
                <a 
                  href="mailto:contact@adwins.in" 
                  className="text-white hover:text-white/80 transition-colors font-medium text-lg"
                >
                  contact@adwins.in
                </a>
              </div>
              <div>
                <p className="text-white/60 text-sm">Phone</p>
                <a 
                  href="tel:+919876543210" 
                  className="text-white hover:text-white/80 transition-colors font-medium text-lg"
                >
                  +91 98765 43210
                </a>
              </div>
               <div>
                 <p className="text-white/60 text-sm">Follow Us on Instagram</p>
                 <a 
                   href="https://www.instagram.com/adwins.in/?utm_source=qr&igsh=MWQxd3hpd3d3ZzV4aQ%3D%3D#" 
                   target="_blank" 
                   rel="noopener noreferrer"
                  className="text-white hover:text-white/80 transition-colors font-medium text-lg"
                 >
                   @adwins.in
                 </a>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 Adwins.in. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;