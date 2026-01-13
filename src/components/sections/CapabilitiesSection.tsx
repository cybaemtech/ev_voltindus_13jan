import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Cog } from "lucide-react";

const capabilities = [
  {
    icon: Cpu,
    title: "Embedded Systems",
    description:
      "Advanced embedded solutions for complex engineering challenges across industries. From firmware development to hardware integration.",
    features: ["Firmware Development", "Hardware Integration", "IoT Solutions", "Real-time Systems"],
  },
  {
    icon: Cog,
    title: "Mechanical Design",
    description:
      "Comprehensive mechanical engineering and design services from concept to production. Expert CAD modeling and prototyping.",
    features: ["CAD Modeling", "Prototyping", "Testing & Validation", "Production Support"],
  },
];

export function CapabilitiesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Core Capabilities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive engineering services spanning embedded systems and
            mechanical design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {capabilities.map((cap, index) => (
            <div
              key={cap.title}
              className="group relative p-8 rounded-2xl gradient-hero overflow-hidden"
            >
              {/* Content */}
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
                  <cap.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                  {cap.title}
                </h3>
                <p className="text-primary-foreground/80 leading-relaxed mb-6">
                  {cap.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {cap.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-primary-foreground/70"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {feature}
                    </div>
                  ))}
                </div>

                <Button variant="hero-outline" size="sm" asChild>
                  <Link to={`/capabilities#${cap.title.toLowerCase().replace(' ', '-')}`}>
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>

              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="accent" size="lg" asChild>
            <Link to="/capabilities">
              View All Capabilities
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
