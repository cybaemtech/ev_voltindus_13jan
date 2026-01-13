import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Factory, Monitor, Car, Cpu, Cog, FlaskConical, Wrench } from "lucide-react";

const industries = [
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Advanced engineering solutions for manufacturing processes, automation, and production optimization.",
    href: "/solutions/manufacturing",
  },
  {
    icon: Monitor,
    title: "IT / Information Technology",
    description: "Technology integration, software-hardware solutions, and IT infrastructure engineering.",
    href: "/solutions/it",
  },
  {
    icon: Car,
    title: "Automotive",
    description: "Automotive engineering solutions including embedded systems and mechanical design.",
    href: "/solutions/automotive",
  },
];

const capabilities = [
  {
    icon: Cpu,
    title: "Embedded Systems",
    description: "Advanced embedded solutions for complex engineering challenges across all industries.",
    href: "/capabilities#embedded",
  },
  {
    icon: Cog,
    title: "Mechanical Design",
    description: "Comprehensive mechanical engineering from concept development to production support.",
    href: "/capabilities#mechanical",
  },
  {
    icon: FlaskConical,
    title: "R&D Services",
    description: "Research and development support for innovative product and technology development.",
    href: "/capabilities#rd",
  },
  {
    icon: Wrench,
    title: "Turnkey Solutions",
    description: "End-to-end engineering solutions from design through manufacturing and deployment.",
    href: "/capabilities#turnkey",
  },
];

const Solutions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Engineering Solutions
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Comprehensive technology and engineering services tailored to your industry needs
            </p>
          </div>
        </section>

        {/* Filter Toggle */}
        <section className="py-12 bg-background border-b border-border">
          <div className="container mx-auto px-4 lg:px-8 flex justify-center gap-4">
            <Button variant="accent" size="lg">By Industry</Button>
            <Button variant="accent-outline" size="lg">By Capability</Button>
          </div>
        </section>

        {/* By Industry */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Solutions by Industry
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {industries.map((industry) => (
                <div key={industry.title} className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <industry.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{industry.title}</h3>
                  <p className="text-muted-foreground mb-6">{industry.description}</p>
                  <Button variant="accent-outline" asChild>
                    <Link to={industry.href}>
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* By Capability */}
        <section className="py-24 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Solutions by Capability
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {capabilities.map((cap) => (
                <div key={cap.title} className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all">
                  <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mb-4">
                    <cap.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{cap.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{cap.description}</p>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to={cap.href}>
                      Explore <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-blue-light/30">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Our engineering team can develop custom solutions for your specific requirements.
            </p>
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">Request Custom Solution</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Solutions;
