import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Delhi",
      rating: 5,
      text: "Travel Club Manipur made our family trip absolutely unforgettable! The attention to detail and care for our children's safety was exceptional. Highly recommended!",
      avatar: "PS",
      trip: "Family Tour to Manipur"
    },
    {
      name: "Rohit Kumar",
      location: "Mumbai",
      rating: 5,
      text: "The adventure tour was beyond my expectations. Professional guides, amazing locations, and well-organized itinerary. Will definitely book again!",
      avatar: "RK",
      trip: "Mountain Adventure"
    },
    {
      name: "Anita Devi",
      location: "Imphal",
      rating: 5,
      text: "As a local, I was impressed by how they showcased the authentic culture of Manipur. The cultural experience tour was beautifully crafted.",
      avatar: "AD",
      trip: "Cultural Experience"
    },
    {
      name: "College Group",
      location: "Bangalore",
      rating: 5,
      text: "Our college trip was perfectly managed. Great coordination, educational value, and lots of fun. The team ensured everyone's safety throughout.",
      avatar: "CG",
      trip: "Educational Tour"
    },
    {
      name: "Tech Corp Team",
      location: "Gurgaon",
      rating: 5,
      text: "Excellent corporate package with team building activities. Helped strengthen our team bonds while exploring beautiful destinations.",
      avatar: "TC",
      trip: "Corporate Tour"
    },
    {
      name: "Rajesh Patel",
      location: "Ahmedabad",
      rating: 5,
      text: "Custom package was exactly what we needed. They listened to our requirements and created a perfect itinerary within our budget.",
      avatar: "RP",
      trip: "Custom Package"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our happy travelers have to say 
            about their experiences with Travel Club Manipur.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative hover:shadow-travel transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* User Info */}
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    <p className="text-xs text-primary font-medium">{testimonial.trip}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-primary rounded-2xl p-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">500+</div>
              <div className="text-primary-foreground/80">Happy Travelers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">4.9★</div>
              <div className="text-primary-foreground/80">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">50+</div>
              <div className="text-primary-foreground/80">Destinations</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">100%</div>
              <div className="text-primary-foreground/80">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;