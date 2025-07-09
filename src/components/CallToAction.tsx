import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Instagram, Mail, Phone, ArrowRight } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white mb-12">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Shopping?
              </h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Join thousands of satisfied customers who trust Adwins.in for their shopping needs. 
                Follow us on Instagram for the latest products and exclusive deals.
              </p>
              
               <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                 <Button 
                   size="lg" 
                   className="bg-white text-primary hover:bg-white/90 shadow-glow"
                   onClick={() => window.open('https://www.instagram.com/adwins.in/?utm_source=qr&igsh=MWQxd3hpd3d3ZzV4aQ%3D%3D#', '_blank')}
                 >
                   <Instagram className="w-5 h-5 mr-2" />
                   Follow on Instagram
                   <ArrowRight className="w-5 h-5 ml-2" />
                 </Button>
                 <Button 
                   variant="outline" 
                   size="lg"
                   className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                   onClick={() => window.open('https://www.instagram.com/adwins.in/?utm_source=qr&igsh=MWQxd3hpd3d3ZzV4aQ%3D%3D#', '_blank')}
                 >
                   Browse Products
                 </Button>
               </div>
              
              <p className="text-white/80 text-sm">
                Check our Instagram for daily updates, new arrivals, and special offers!
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                <p className="text-white/80 mb-4">Get in touch for any queries or support</p>
                <a 
                  href="mailto:contact@adwins.in" 
                  className="text-white hover:text-white/80 font-medium underline text-lg"
                >
                  contact@adwins.in
                </a>
              </CardContent>
            </Card>

            {/* Phone Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                <p className="text-white/80 mb-4">Speak directly with our support team</p>
                <a 
                  href="tel:+919876543210" 
                  className="text-white hover:text-white/80 font-medium underline text-lg"
                >
                  +91 98765 43210
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;