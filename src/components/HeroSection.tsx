import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, PlusCircle } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <div className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/90" />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Lost Something?<br />
            <span className="text-accent">We'll Help You Find It</span>
          </h1>
          
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Welcome to Lost and Found @AIET — A smart way to reunite students with their belongings
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link to="/report-lost">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2 font-semibold">
                <Search size={20} />
                Report Lost Item
              </Button>
            </Link>
            <Link to="/report-found">
              <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 border-primary-foreground/30 font-semibold">
                <PlusCircle size={20} />
                Report Found Item
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
