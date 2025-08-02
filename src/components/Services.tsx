import { 
  Users, 
  Heart, 
  GraduationCap, 
  Settings, 
  Mountain, 
  Camera, 
  Building2,
  Calendar,
  MapPin,
  Shield
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Users,
      title: "Group Tours",
      description: "Perfect for friends and colleagues looking to explore together. Enjoy shared experiences and create lasting bonds.",
      features: ["Customizable itineraries", "Group discounts", "Professional guides"],
      color: "text-blue-600"
    },
    {
      icon: Heart,
      title: "Family Tours",
      description: "Kid-friendly packages designed for families. Safe, comfortable, and entertaining for all ages.",
      features: ["Child-safe activities", "Family accommodations", "Educational experiences"],
      color: "text-pink-600"
    },
    {
      icon: GraduationCap,
      title: "School & College Tours",
      description: "Educational trips combining learning with adventure. Historical sites, cultural immersion, and more.",
      features: ["Educational focus", "Safety protocols", "Group supervision"],
      color: "text-purple-600"
    },
    {
      icon: Settings,
      title: "Custom Packages",
      description: "Personalized travel planning tailored to your specific needs and preferences.",
      features: ["Flexible dates", "Custom activities", "Budget-friendly options"],
      color: "text-green-600"
    },
    {
      icon: Mountain,
      title: "Adventure Tours",
      description: "Thrilling trekking, hiking, and adventure sports in the beautiful landscapes of Manipur and beyond.",
      features: ["Expert guides", "Safety equipment", "Various difficulty levels"],
      color: "text-orange-600"
    },
    {
      icon: Camera,
      title: "Cultural Experiences",
      description: "Immerse yourself in local culture, cuisine, festivals, and traditional handicrafts.",
      features: ["Local interactions", "Authentic cuisine", "Cultural workshops"],
      color: "text-red-600"
    },
    {
      icon: Building2,
      title: "Corporate Packages",
      description: "Team-building and MICE services for companies. Professional event management and group activities.",
      features: ["Team building", "Conference facilities", "Professional planning"],
      color: "text-indigo-600"
    }
  ];

  const features = [
    {
      icon: Calendar,
      title: "Flexible Booking",
      description: "Easy date changes and cancellation policies"
    },
    {
      icon: MapPin,
      title: "Expert Guides",
      description: "Local knowledge and professional guidance"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Comprehensive safety measures and insurance"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Travel Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From adventure seekers to cultural enthusiasts, we offer diverse travel experiences 
            tailored to every type of traveler. Discover your perfect journey with us.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-travel transition-all duration-300 hover:-translate-y-2 border-border/50">
              <CardHeader className="text-center pb-4">
                <div className={`inline-flex p-4 rounded-full bg-secondary/50 mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className={`h-8 w-8 ${service.color}`} />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors border-2 border-muted hover:border-primary">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="bg-primary/5 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">
            Why Choose Travel Club Manipur?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;