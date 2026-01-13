import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Cpu, 
  Cog, 
  Wrench, 
  Car, 
  Bike, 
  Bus,
  Sparkles,
  Box,
  Layers,
  Monitor,
  Code,
  Rocket,
  Factory,
  PenTool,
  Settings,
  Zap,
  Truck
} from "lucide-react";
import rdVideo from "@/assets/rd-video.mp4";
import mechanicalImage from "@/assets/mechanical-design.png";
import turnkeyImage from "@/assets/turnkey-solutions.png";
import embeddedImage from "@/assets/embedded-systems.png";
import capabilitiesHeroBg from "@/assets/capabilities-hero-bg.png";
import twoWheelerImage from "@/assets/two wheeler.png";
import threeWheelerImage from "@/assets/three wheeler.png";
import fourWheelerImage from "@/assets/foure wheeler.png";
import electricBusImage from "@/assets/electric-bus.png";

const Capabilities = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero - Immersive */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={capabilitiesHeroBg} 
              alt="Capabilities background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/80" />
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-8">
                <Settings className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-primary-foreground">Deep Technical Expertise</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 tracking-tight">
                Services & <span className="text-accent">Capabilities</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed mb-8">
                Engineering the Ecosystem of Mobility
              </p>
              
              <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
                We function as a comprehensive Technology Partner, offering specialized expertise across the EV value chain through four core technical pillars.
              </p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </section>

        {/* From Concept to Production - Development Process */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-background to-card/30">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                <Rocket className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">Complete Development Lifecycle</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                From Concept to <span className="text-accent">Production</span>
              </h2>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                A comprehensive 8-stage development process that transforms innovative ideas into market-ready electric vehicles
              </p>
            </div>

            {/* Development Process Steps */}
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {[
                {
                  stage: "01",
                  title: "Concept & Strategy",
                  description: "Define market, use case, targets & regulations",
                  icon: PenTool,
                  gradient: "from-accent/20 to-accent/5"
                },
                {
                  stage: "02", 
                  title: "Design & Packaging",
                  description: "Exterior styling, interior ergonomics & vehicle layout",
                  icon: Sparkles,
                  gradient: "from-primary/20 to-primary/5"
                },
                {
                  stage: "03",
                  title: "Platform & Architecture", 
                  description: "Chassis, battery, powertrain & E/E architecture",
                  icon: Box,
                  gradient: "from-accent/20 to-accent/5"
                },
                {
                  stage: "04",
                  title: "Engineering & Simulation",
                  description: "Structural, thermal, NVH & range validation",
                  icon: Cpu,
                  gradient: "from-primary/20 to-primary/5"
                },
                {
                  stage: "05",
                  title: "Prototyping",
                  description: "Functional prototypes & real-world evaluation",
                  icon: Wrench,
                  gradient: "from-accent/20 to-accent/5"
                },
                {
                  stage: "06",
                  title: "Testing & Compliance", 
                  description: "Safety, durability & homologation readiness",
                  icon: Settings,
                  gradient: "from-primary/20 to-primary/5"
                },
                {
                  stage: "07",
                  title: "Manufacturing & Industrialization",
                  description: "Tooling, supplier readiness & pilot builds",
                  icon: Factory,
                  gradient: "from-accent/20 to-accent/5"
                },
                {
                  stage: "08",
                  title: "Start of Production",
                  description: "SOP, ramp-up & market launch",
                  icon: Rocket,
                  gradient: "from-primary/20 to-primary/5"
                }
              ].map((step, i) => (
                <div 
                  key={i}
                  className={`group relative p-8 rounded-3xl bg-gradient-to-br ${step.gradient} border border-border hover:border-accent/50 transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-2xl bg-foreground/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                        <step.icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors" />
                      </div>
                      <span className="text-3xl font-bold text-accent/60 group-hover:text-accent transition-colors">
                        {step.stage}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Process Flow Visualization */}
            
          </div>
        </section>

        {/* Pillar 1: Structural Engineering & BIW */}
        <section className="py-24 relative" id="structural">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Section Header */}
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center flex-shrink-0">
                <Factory className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <span className="text-accent font-semibold text-sm uppercase tracking-wider">Pillar 01</span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Structural Engineering & BIW</h2>
              </div>
            </div>

            {/* Content Flow */}
            <div className="relative">
              {/* Vertical line connector */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent hidden lg:block" />
              
              <div className="space-y-8 lg:pl-24">
                {/* Foundation Statement */}
                <div className="relative">
                  <div className="absolute -left-24 top-2 w-4 h-4 rounded-full bg-accent hidden lg:block" />
                  <p className="text-xl text-foreground font-medium p-6 rounded-2xl bg-gradient-to-r from-accent/10 to-transparent border-l-4 border-accent">
                    Built on a foundation of <span className="text-accent font-bold">deep manufacturing background</span>.
                  </p>
                </div>

                {/* Cards Grid - Staggered */}
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      title: "Body in White (BIW)",
                      description: "Complete chassis and frame design, ensuring structural rigidity and safety compliance.",
                      icon: Box
                    },
                    {
                      title: "Sheet Metal Fabrication",
                      description: "End-to-end handling of sheet metal parts, including complex bending and precision welding processes.",
                      icon: Layers
                    },
                    {
                      title: "Assembly Integration",
                      description: "Authentic, live insights into the assembly line and parts integration to ensure every component fits seamlessly.",
                      icon: Cog
                    }
                  ].map((item, i) => (
                    <div 
                      key={i}
                      className="group relative p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative">
                        <item.icon className="w-10 h-10 text-accent mb-4" />
                        <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                        <p className="text-muted-foreground text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Image - Full Width Bleed */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl mt-8">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10" />
                  <img
                    src={mechanicalImage}
                    alt="Structural Engineering and Body in White Development"
                    className="w-full h-80 md:h-96 object-cover"
                  />
                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="px-4 py-2 rounded-full bg-accent/90 text-accent-foreground text-sm font-medium">
                      Precision Engineering Lab
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pillar 2: Advanced Product Design & Studio */}
        <section className="py-24 bg-card relative" id="design">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Section Header - Right Aligned */}
            <div className="flex items-center gap-4 mb-12 justify-end text-right">
              <div>
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Pillar 02</span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Advanced Product Design & Studio</h2>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <PenTool className="w-8 h-8 text-primary" />
              </div>
            </div>

            {/* Core Strength Statement */}
            <div className="text-center mb-12">
              <p className="text-2xl md:text-3xl font-bold text-foreground">
                Our Core Strength: Where <span className="text-primary">Aesthetics</span> Meet <span className="text-accent">Aerodynamics</span>
              </p>
            </div>

            {/* Horizontal Scroll Style Cards */}
            <div className="flex flex-col lg:flex-row gap-6 mb-12">
              {[
                {
                  title: "Studio Design & Renders",
                  description: "High-fidelity 3D visualization to validate concepts before prototyping.",
                  icon: Monitor,
                  gradient: "from-primary/20 to-primary/5"
                },
                {
                  title: "Plastic Product Design",
                  description: "Comprehensive design capabilities for spare parts, interiors, and exteriors.",
                  icon: Sparkles,
                  gradient: "from-accent/20 to-accent/5"
                },
                {
                  title: "Moulding",
                  description: "Precision design for injection moulding and tooling, ensuring mass-production viability.",
                  icon: Box,
                  gradient: "from-primary/20 to-accent/5"
                }
              ].map((item, i) => (
                <div 
                  key={i}
                  className={`flex-1 relative p-8 rounded-3xl bg-gradient-to-br ${item.gradient} border border-border overflow-hidden group`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-foreground/5 to-transparent rounded-bl-full" />
                  <item.icon className="w-12 h-12 text-foreground mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>

            {/* R&D Video - Cinematic */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <video
                src={rdVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-80 md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
              <div className="absolute top-6 left-6 z-20">
                <span className="px-6 py-3 rounded-full bg-background/80 backdrop-blur-sm text-foreground font-semibold">
                  Innovation in Motion
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Pillar 3: Embedded Systems & Software Intelligence */}
        <section className="py-24 relative overflow-hidden" id="embedded">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(90deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 60px),
                               repeating-linear-gradient(0deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 60px)`
            }} />
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative">
            {/* Section Header - Center */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-accent-foreground" />
                </div>
              </div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider block mb-2">Pillar 03</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Embedded Systems & Software Intelligence</h2>
              <p className="text-xl text-muted-foreground">
                The <span className="text-accent font-bold">"Major Role"</span> in Modern EV Performance
              </p>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Large Card - Embedded Systems */}
              <div className="lg:col-span-2 relative rounded-3xl overflow-hidden group">
                <img
                  src={embeddedImage}
                  alt="Embedded Systems Development"
                  className="w-full h-full min-h-[300px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">Embedded Systems</h3>
                  <p className="text-muted-foreground">Custom architecture for vehicle control units and electronic systems.</p>
                </div>
              </div>

              {/* Stacked Cards */}
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <Monitor className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-bold text-foreground mb-2">UI/UX Design</h3>
                  <p className="text-muted-foreground text-sm">Designing the "Look & Feel" of the driver interface for intuitive interaction.</p>
                </div>
                
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors">
                  <Code className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-lg font-bold text-foreground mb-2">Software Integration</h3>
                  <p className="text-muted-foreground text-sm">Seamless merging of hardware and software layers.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pillar 4: Turnkey Vehicle Development */}
        <section className="py-24 bg-gradient-to-b from-card to-background relative" id="turnkey">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <span className="text-primary font-semibold text-sm uppercase tracking-wider">Pillar 04</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">Turnkey Vehicle Development</h2>
                </div>
              </div>
              <p className="text-2xl font-bold text-gradient">From Scratch to Scale.</p>
            </div>

            {/* Timeline Style Content */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Left - Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={turnkeyImage}
                  alt="Turnkey Vehicle Development"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent" />
              </div>

              {/* Right - Content */}
              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-accent">
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-accent" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Full Lifecycle R&D</h3>
                  <p className="text-muted-foreground">We are available to start development from scratch and guide the project until the finished EV product is ready.</p>
                </div>

                <div className="relative pl-8 border-l-2 border-primary">
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Multi-Segment Expertise</h3>
                  <p className="text-muted-foreground">Our engineering capabilities cover the entire spectrum of electric mobility.</p>
                </div>

                <div className="relative pl-8 border-l-2 border-accent">
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-accent" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Innovation Outsourcing</h3>
                  <p className="text-muted-foreground">We act as the dedicated technology partner for companies looking to outsource complex R&D projects.</p>
                </div>
              </div>
            </div>

            {/* Vehicle Segments - Floating Cards */}
            <div className="relative p-8 rounded-3xl bg-gradient-to-r from-accent/5 via-primary/5 to-accent/5 border border-border">
              <h3 className="text-center text-lg font-semibold text-muted-foreground mb-8">Multi-Segment Expertise</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { image: twoWheelerImage, label: "2-Wheelers" },
                  { image: threeWheelerImage, label: "3-Wheelers" },
                  { image: fourWheelerImage, label: "4-Wheelers" },
                  { image: electricBusImage, label: "Electric Buses" }
                ].map((segment, i) => (
                  <div key={i} className="text-center group">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-card border border-border flex items-center justify-center mb-3 group-hover:border-accent group-hover:shadow-lg transition-all p-2">
                      <img 
                        src={segment.image} 
                        alt={segment.label}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{segment.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 gradient-accent opacity-90" />
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
            <Rocket className="w-16 h-16 text-accent-foreground mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Ready to Leverage Our Expertise?
            </h2>
            <p className="text-accent-foreground/80 mb-8 max-w-xl mx-auto text-lg">
              Let's discuss how our engineering capabilities can transform your vision into road-ready reality.
            </p>
            <Button size="lg" className="bg-white text-accent hover:bg-white/90" asChild>
              <Link to="/contact">
                Start Your Project <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Capabilities;
