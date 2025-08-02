import { Heart, Users, Award, TreePine } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion for Travel",
      description: "We believe travel enriches lives and creates lasting memories. Our passion drives everything we do."
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your satisfaction is our priority. We go above and beyond to ensure every journey exceeds expectations."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in service quality, safety, and professional expertise."
    },
    {
      icon: TreePine,
      title: "Sustainable Tourism",
      description: "We're committed to responsible travel that respects local communities and protects the environment."
    }
  ];

  const teamMembers = [
    {
      name: "Rajesh Ningombam",
      role: "Founder & CEO",
      description: "20+ years in tourism industry",
      image: "/lovable-uploads/cc3341d4-4922-42eb-b780-8d37262955ed.png"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Travel Club Manipur
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Born from a passion for showcasing the beauty of Northeast India, Travel Club Manipur 
            has been creating unforgettable travel experiences since our inception.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">Our Story</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Travel Club Manipur was founded with a simple yet powerful vision: to share the incredible 
              beauty, rich culture, and warm hospitality of Manipur and the Northeast region with travelers 
              from around the world.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              What started as a small local initiative has grown into a trusted travel company that has 
              facilitated journeys for hundreds of satisfied travelers. We take pride in our deep local 
              knowledge, commitment to safety, and dedication to authentic experiences.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Today, we offer a comprehensive range of travel services, from adventure tours and cultural 
              experiences to corporate packages and educational trips. Our mission remains unchanged: 
              to create meaningful travel experiences that connect people with places and cultures.
            </p>
            <Button className="shadow-glow">
              Read Our Full Story
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/lovable-uploads/1ed9b5f6-b511-4e25-8019-fbf0197ac079.png"
              alt="Travel Club Manipur team"
              className="rounded-lg shadow-travel h-48 object-cover"
            />
            <img
              src="/lovable-uploads/94eb90d5-edda-492f-be50-840c2d4ded73.png"
              alt="Adventure tour"
              className="rounded-lg shadow-travel h-48 object-cover mt-8"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-travel transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-3">{value.title}</h4>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-card rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-center text-foreground mb-8">
            Meet Our Team
          </h3>
          <div className="flex justify-center">
            {teamMembers.map((member, index) => (
              <Card key={index} className="max-w-sm">
                <CardContent className="p-6 text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto mb-4 shadow-travel"
                  />
                  <h4 className="font-semibold text-foreground mb-1">{member.name}</h4>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">
              Led by experienced professionals who are passionate about travel and dedicated to your satisfaction.
            </p>
            <Button variant="outline">
              Meet the Full Team
            </Button>
          </div>
        </div>

        {/* Mission & Sustainability */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-primary/5 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the leading travel company in Northeast India, providing exceptional travel experiences 
              that showcase the region's natural beauty, rich culture, and warm hospitality while ensuring 
              sustainable tourism practices that benefit local communities.
            </p>
          </div>
          
          <div className="bg-accent/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Sustainability Commitment</h3>
            <p className="text-muted-foreground leading-relaxed">
              We are committed to responsible tourism that preserves the environment, respects local cultures, 
              and contributes to the economic development of the communities we visit. Every tour is designed 
              with sustainability in mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;