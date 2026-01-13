import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Target, Rocket, Globe, Cpu, Factory, Zap } from "lucide-react";
import twoWheelerImg from "@/assets/two wheeler.png";
import threeWheelerImg from "@/assets/three wheeler.png";
import fourWheelerImg from "@/assets/foure wheeler.png";
import electricBusImg from "@/assets/electric-bus.png";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - Theme Statement */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
              <Factory className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Manufacturing × Technology</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight">
              About <span className="text-gradient">Volt Indus</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Where cutting-edge technology meets manufacturing excellence
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are - Full Width Immersive */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-card via-background to-card" />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Visual Element */}
            <div className="relative">
              <div className="aspect-square max-w-lg mx-auto relative">
                {/* Animated rings representing EV ecosystem */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/20 animate-spin" style={{ animationDuration: '30s' }} />
                <div className="absolute inset-8 rounded-full border-2 border-dashed border-primary/20 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
                <div className="absolute inset-16 rounded-full border-2 border-dashed border-accent/30 animate-spin" style={{ animationDuration: '20s' }} />

                {/* Center content - EV Production Hub */}
                <div className="absolute inset-24 rounded-full gradient-accent flex items-center justify-center">
                  <div className="text-center">
                    <Factory className="w-16 h-16 text-accent-foreground mx-auto mb-2" />
                    <span className="text-accent-foreground font-bold text-sm">EV Production</span>
                    <span className="text-accent-foreground font-bold text-sm block">Ecosystem</span>
                  </div>
                </div>

                {/* Sequential orbital rotation - vehicles follow each other */}
                
                {/* 2 Wheeler - starts first */}
                <div className="absolute inset-4 animate-spin" style={{ animationDuration: '16s', animationDelay: '0s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-xl bg-card border border-border flex items-center justify-center shadow-lg overflow-hidden">
                    <img 
                      src={twoWheelerImg} 
                      alt="2 Wheeler" 
                      className="w-12 h-12 object-contain animate-spin"
                      style={{ animationDuration: '16s', animationDirection: 'reverse' }}
                    />
                  </div>
                </div>

                {/* 3 Wheeler - starts after 4s delay */}
                <div className="absolute inset-4 animate-spin" style={{ animationDuration: '16s', animationDelay: '4s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-xl bg-card border border-border flex items-center justify-center shadow-lg overflow-hidden">
                    <img 
                      src={threeWheelerImg} 
                      alt="3 Wheeler" 
                      className="w-12 h-12 object-contain animate-spin"
                      style={{ animationDuration: '16s', animationDirection: 'reverse', animationDelay: '4s' }}
                    />
                  </div>
                </div>

                {/* 4 Wheeler - starts after 8s delay */}
                <div className="absolute inset-4 animate-spin" style={{ animationDuration: '16s', animationDelay: '8s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-xl bg-card border border-border flex items-center justify-center shadow-lg overflow-hidden">
                    <img 
                      src={fourWheelerImg} 
                      alt="4 Wheeler" 
                      className="w-12 h-12 object-contain animate-spin"
                      style={{ animationDuration: '16s', animationDirection: 'reverse', animationDelay: '8s' }}
                    />
                  </div>
                </div>

                {/* Electric Bus - starts after 12s delay */}
                <div className="absolute inset-4 animate-spin" style={{ animationDuration: '16s', animationDelay: '12s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-xl bg-card border border-border flex items-center justify-center shadow-lg overflow-hidden">
                    <img 
                      src={electricBusImg} 
                      alt="Electric Bus" 
                      className="w-12 h-12 object-contain animate-spin"
                      style={{ animationDuration: '16s', animationDirection: 'reverse', animationDelay: '12s' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">Who We Are</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  The Architects of Future Mobility
                </h3>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                We are a specialized <span className="text-foreground font-semibold">Technology Partner</span> dedicated to the electric vehicle revolution. Bridging the gap between conceptual design and tangible reality, we serve as the strategic R&D wing for EV companies, OEMs, and Tier-1 suppliers who require deep technical expertise to bring their visions to life.
              </p>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-accent/5 to-primary/5 border border-accent/10">
                <p className="text-foreground leading-relaxed">
                  With a foundation rooted deeply in <span className="font-semibold">manufacturing backgrounds</span>, we understand that a great design must be buildable. Unlike purely digital consultancies, we possess the practical know-how of the assembly line, ensuring that every project we undertake is engineered for <span className="text-accent font-semibold">production viability</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Split Cards */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full p-8 lg:p-12 rounded-3xl bg-background border border-border overflow-hidden">
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full" />

                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mb-8">
                    <Target className="w-8 h-8 text-accent-foreground" />
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-4">Mission Statement</h3>

                  <p className="text-3xl md:text-4xl font-bold text-gradient mb-6 leading-tight">
                    Engineer the Impossible, From Sketch to Scale.
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    Our mission is to accelerate the transition to sustainable energy by providing end-to-end engineering solutions. We exist to empower our clients—from startups to established OEMs—by transforming their concepts into road-ready reality.
                  </p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full p-8 lg:p-12 rounded-3xl bg-background border border-border overflow-hidden">
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />

                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                    <Rocket className="w-8 h-8 text-primary" />
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-4">Vision Statement</h3>

                  <p className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                    <span className="text-primary">Driving</span> a Greener, Smarter Tomorrow.
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    Our vision is to become the global benchmark for EV Technology Partnerships. We aspire to create a world where Green Energy goals and sustainability are integrated into every layer of vehicle design, and where niche technological expertise is accessible to all forward-thinking companies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-gradient">Leadership</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Driven by innovation and backed by deep industry experience
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-accent/5 to-primary/5 border border-accent/10">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full gradient-accent flex items-center justify-center mx-auto mb-6">
                  <Factory className="w-12 h-12 text-accent-foreground" />
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-4">Engineering Excellence</h3>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Our leadership team combines decades of manufacturing expertise with cutting-edge technology innovation. 
                  We bring together professionals who have successfully delivered complex EV projects from concept to production.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="text-center p-4 rounded-xl bg-background/50">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <Cpu className="w-6 h-6 text-accent" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Technical Vision</h4>
                    <p className="text-sm text-muted-foreground">Strategic R&D leadership with deep embedded systems expertise</p>
                  </div>
                  
                  <div className="text-center p-4 rounded-xl bg-background/50">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <Factory className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Manufacturing</h4>
                    <p className="text-sm text-muted-foreground">Production-focused approach ensuring scalable solutions</p>
                  </div>
                  
                  <div className="text-center p-4 rounded-xl bg-background/50">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <Globe className="w-6 h-6 text-accent" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Sustainability</h4>
                    <p className="text-sm text-muted-foreground">Green energy integration at every design level</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We're Different - Horizontal Scroll Feel */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The unique intersection that makes us the ideal technology partner
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Factory,
                title: "Manufacturing DNA",
                description: "Deep roots in production ensure every design is buildable at scale",
                gradient: "from-accent/10 to-accent/5"
              },
              {
                icon: Cpu,
                title: "Technical Expertise",
                description: "Strategic R&D capabilities for EV companies, OEMs, and Tier-1 suppliers",
                gradient: "from-primary/10 to-primary/5"
              },
              {
                icon: Globe,
                title: "Sustainability Focus",
                description: "Green Energy goals integrated into every layer of vehicle design",
                gradient: "from-accent/10 to-primary/5"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-gradient-to-br border border-border hover:border-accent/30 transition-all duration-300"
                style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.gradient} opacity-50`} />

                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-7 h-7 text-accent" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
