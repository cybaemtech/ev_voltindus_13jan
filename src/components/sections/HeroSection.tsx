import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-bg.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Zero Emission Electric Bus"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-24">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <span className="inline-block px-4 py-2 rounded-lg border-2 border-white/30 bg-accent/20 text-white text-sm font-medium mb-6 whitespace-nowrap backdrop-blur-sm">
              Engineering Excellence Since 2009
            </span>
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Advanced Engineering Expertise in{" "}
            <span className="text-accent">R&D & Design</span>
          </h1>

          <p
            className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Technology partner delivering innovative embedded and mechanical
            solutions for manufacturing and IT sectors worldwide.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button variant="hero" size="lg" asChild>
              <Link to="/capabilities">
                Explore Our Capabilities
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/contact">Partner With Us</Link>
            </Button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary-foreground/20 animate-fade-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent">20+</div>
              <div className="text-sm text-primary-foreground/60">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent">ISO</div>
              <div className="text-sm text-primary-foreground/60">9001 Certified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
