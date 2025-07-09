import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Package, ArrowRight } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="animate-fade-in">
          {/* Brand Badge */}
          <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
            <Shield className="w-4 h-4 mr-2" />
            Trusted E-commerce Platform
          </Badge>
          
          {/* Logo and Main Heading */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/lovable-uploads/810f5112-6e88-4300-894f-431763c7fe72.png" 
              alt="Adwins.in Logo" 
              className="w-24 h-24 mb-4"
            />
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-center">
              <span className="block">Welcome to</span>
              <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                ADWINS.IN
              </span>
            </h1>
          </div>
          
          {/* Unique Selling Proposition */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-8 py-4 border border-white/20">
              <Package className="w-6 h-6 text-accent" />
               <span className="text-xl md:text-2xl font-semibold">
                 COD (Cash on Delivery) with Open Box
               </span>
            </div>
          </div>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for quality products across all digital channels. 
            Experience shopping with confidence and convenience.
          </p>
          
           {/* CTA Buttons */}
           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
             <Button 
               size="lg" 
               className="bg-white text-primary hover:bg-white/90 shadow-glow"
               onClick={() => window.open('https://www.instagram.com/adwins.in/?utm_source=qr&igsh=MWQxd3hpd3d3ZzV4aQ%3D%3D#', '_blank')}
             >
               Explore Products
               <ArrowRight className="w-5 h-5 ml-2" />
             </Button>
             <Button 
               variant="outline" 
               size="lg" 
               className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
               onClick={() => window.open('https://www.instagram.com/adwins.in/?utm_source=qr&igsh=MWQxd3hpd3d3ZzV4aQ%3D%3D#', '_blank')}
             >
               Learn More
             </Button>
           </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;