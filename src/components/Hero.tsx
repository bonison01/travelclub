import { ArrowRight, MapPin, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-manipur.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Explore the World with{" "}
            <span className="text-accent bg-gradient-to-r from-accent to-yellow-300 bg-clip-text text-transparent">
              Travel Club Manipur
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Discover breathtaking destinations, create unforgettable memories, and experience 
            the magic of travel with Manipur's premier travel company. From adventure tours 
            to cultural experiences, we make your dream journeys come true.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-10">
            <div className="flex items-center gap-2 text-white">
              <Users className="h-6 w-6 text-accent" />
              <span className="text-lg font-semibold">500+ Happy Travelers</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <MapPin className="h-6 w-6 text-accent" />
              <span className="text-lg font-semibold">50+ Destinations</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Star className="h-6 w-6 text-accent" />
              <span className="text-lg font-semibold">4.9 Rating</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              variant="hero"
              size="lg" 
              className="text-lg px-8 py-6"
            >
              Plan Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 font-semibold bg-white/10 backdrop-blur-sm"
            >
              Explore Packages
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;