import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("all");

  const galleryItems = [
    {
      src: "/lovable-uploads/1ed9b5f6-b511-4e25-8019-fbf0197ac079.png",
      alt: "Travel Club Manipur group at airport",
      category: "group",
      title: "Airport Group Photo",
      description: "Our happy travelers ready for their journey"
    },
    {
      src: "/lovable-uploads/faa2c8fa-9379-499d-9392-c944554c1dcf.png",
      alt: "Travel Club Manipur team photo",
      category: "group",
      title: "Team Adventure",
      description: "Creating memories together"
    },
    {
      src: "/lovable-uploads/cc3341d4-4922-42eb-b780-8d37262955ed.png",
      alt: "Team member portrait",
      category: "team",
      title: "Our Expert Guide",
      description: "Professional and experienced travel guide"
    },
    {
      src: "/lovable-uploads/94eb90d5-edda-492f-be50-840c2d4ded73.png",
      alt: "Mountain adventure group",
      category: "adventure",
      title: "Mountain Expedition",
      description: "Adventure tour in snowy mountains"
    }
  ];

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "group", label: "Group Tours" },
    { id: "adventure", label: "Adventures" },
    { id: "team", label: "Our Team" }
  ];

  const filteredItems = activeTab === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Travel Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore memorable moments from our travels. See the joy, adventure, and beautiful 
            destinations that await you with Travel Club Manipur.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeTab === category.id ? "default" : "outline"}
                onClick={() => setActiveTab(category.id)}
                className={`mb-2 ${activeTab === category.id ? 'shadow-lg' : 'border-2 border-muted hover:border-primary'}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-travel transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-white/80">{item.description}</p>
                  </div>
                </div>
                <Badge className="absolute top-4 right-4 bg-primary/90 text-primary-foreground">
                  {item.category}
                </Badge>
              </div>
            </Card>
          ))}
        </div>

        {/* Video Section */}
        <div className="bg-gradient-card rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Experience Our Adventures
          </h3>
          <p className="text-muted-foreground mb-6">
            Watch our travel vlogs and get inspired for your next adventure
          </p>
          <Button className="shadow-lg bg-primary text-primary-foreground hover:bg-primary/90">
            View Travel Videos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;