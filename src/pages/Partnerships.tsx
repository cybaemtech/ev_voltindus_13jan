import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Handshake,
  Target,
  TrendingUp,
  Zap,
  Shield,
  Users,
  Globe,
  Cpu,
  Car,
  Bus,
  Factory,
  Layers,
  CheckCircle,
  Rocket,
  PieChart,
  BarChart3
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, Cell, XAxis, YAxis } from "recharts";
import EVMarketVideo from "@/assets/EV_Market_Video.mp4";
import mechanicalImage from "@/assets/mechanical-design.png";
import turnkeyImage from "@/assets/Picture6.jpg";
import highMarginsImage from "@/assets/High Margins.png";
import lowCapexImage from "@/assets/Low Capex.png";
import strongCashFlowImage from "@/assets/Strong Cash Flow.png";

// Market data for remaining charts
const evSalesData = [
  { year: "2022", sales: 10 },
  { year: "2023", sales: 14 },
  { year: "2024", sales: 17 },
  { year: "2025", sales: 20 },
];

const chartConfig = {
  sales: {
    label: "EV Sales (Millions)",
    color: "hsl(var(--primary))",
  },
};

const capabilities = [
  {
    icon: Factory,
    title: "Body-in-White & Structural Engineering",
    description: "Robust frameworks tailored for safety and performance.",
  },
  {
    icon: Layers,
    title: "Studio-Grade Product Design",
    description: "Aesthetic and functional innovations that captivate markets.",
  },
  {
    icon: Cpu,
    title: "Embedded Systems & Software",
    description: "Advanced electronics and seamless connectivity.",
  },
  {
    icon: Car,
    title: "Full Vehicle Development",
    description: "2-wheelers to buses, compliant with global standards.",
  },
];

const timelineItems = [
  {
    phase: "Phase 1",
    title: "Multi-year EV Platform Roadmaps",
    description: "Strategic planning and long-term development partnerships aligned with market evolution.",
  },
  {
    phase: "Phase 2",
    title: "Co-investments in Engineering Tools",
    description: "Shared investments in advanced capabilities and proprietary technologies.",
  },
  {
    phase: "Phase 3",
    title: "Scalable Programs to 2035",
    description: "Capitalize on booming automotive outsourcing and EV adoption trends.",
  },
];

const Partnerships = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section - Premium Animated Design */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center py-16 px-4 pb-32 overflow-hidden bg-[#e8ecf1]">
          {/* Decorative rotating circles */}
          <div className="absolute top-[-200px] left-[-150px] w-[600px] h-[600px] border-2 border-[#a0aec0] rounded-full opacity-15 animate-spin" style={{ animationDuration: '30s' }} />
          <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] border-2 border-[#a0aec0] rounded-full opacity-15 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />

          {/* Pulsing dots on circles */}
          <div className="absolute top-[15%] left-[12%] w-4 h-4 bg-[#2563eb] rounded-full shadow-[0_0_20px_rgba(37,99,235,0.6)] animate-pulse" />
          <div className="absolute bottom-[20%] right-[15%] w-4 h-4 bg-[#2563eb] rounded-full shadow-[0_0_20px_rgba(37,99,235,0.6)] animate-pulse" style={{ animationDelay: '1s' }} />

          {/* Abstract floating shapes with morphing animation */}
          <div
            className="absolute top-[10%] left-[5%] w-[300px] h-[300px] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] opacity-20 animate-morph-float"
            style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
              filter: 'blur(40px)',
              animationDelay: '0s'
            }}
          />
          <div
            className="absolute top-[60%] left-[10%] w-[250px] h-[250px] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] opacity-20 animate-morph-float"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
              filter: 'blur(40px)',
              animationDelay: '2s'
            }}
          />
          <div
            className="absolute top-[15%] right-[8%] w-[280px] h-[280px] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] opacity-20 animate-morph-float"
            style={{
              background: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
              filter: 'blur(40px)',
              animationDelay: '4s'
            }}
          />
          <div
            className="absolute bottom-[10%] right-[5%] w-[320px] h-[320px] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] opacity-20 animate-morph-float"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
              filter: 'blur(40px)',
              animationDelay: '1s'
            }}
          />

          {/* Geometric sliding lines */}
          <div
            className="absolute top-[25%] left-[15%] w-[200px] h-[1px] opacity-30 animate-line-slide"
            style={{ background: 'linear-gradient(90deg, transparent, #2563eb, transparent)' }}
          />
          <div
            className="absolute top-[70%] right-[20%] w-[250px] h-[1px] opacity-30 animate-line-slide"
            style={{
              background: 'linear-gradient(90deg, transparent, #2563eb, transparent)',
              animationDelay: '1s'
            }}
          />

          {/* Floating particles */}
          <div className="absolute top-[20%] left-[25%] w-1 h-1 bg-[#2563eb] rounded-full animate-particle-float" style={{ animationDelay: '0s' }} />
          <div className="absolute top-[40%] right-[30%] w-1 h-1 bg-[#2563eb] rounded-full animate-particle-float" style={{ animationDelay: '1.5s' }} />
          <div className="absolute bottom-[30%] left-[20%] w-1 h-1 bg-[#2563eb] rounded-full animate-particle-float" style={{ animationDelay: '3s' }} />
          <div className="absolute bottom-[20%] right-[25%] w-1 h-1 bg-[#2563eb] rounded-full animate-particle-float" style={{ animationDelay: '4.5s' }} />

          {/* Hero content */}
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#cbd5e1] border border-[#94a3b8] text-[#475569] mb-8 animate-slideDown">
              <Handshake className="w-4 h-4" />
              <span className="text-sm font-medium">Investors and Partners</span>
            </div>

            <h1 className="text-[clamp(40px,8vw,90px)] font-extrabold leading-[1.1] mb-6 text-[#1e3a5f] animate-fadeInUp" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
              Unlock the Future of{" "}
              <span className="text-gradient">Electric Mobility</span>
            </h1>

            <p className="text-[clamp(16px,2vw,20px)] text-[#64748b] max-w-[650px] mx-auto mb-10 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
              Join us at the forefront of the EV revolution—a capital-efficient pathway to high-margin growth
              where electric vehicles will account for one in every four new sales by 2025.
            </p>

            <div className="animate-fadeInUp" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
              <Button
                size="lg"
                className="relative overflow-hidden bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-10 py-6 text-lg rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:shadow-[0_15px_40px_rgba(37,99,235,0.5)] hover:-translate-y-1 hover:scale-105 active:translate-y-0 active:scale-98 transition-all duration-300 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-500"
                asChild
              >
                <Link to="/contact" className="inline-flex items-center gap-2">
                  Investment Inquiry
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats section */}
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-10 mt-20 animate-fadeInUp" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
            <div className="text-center transition-transform duration-300 hover:-translate-y-1">
              <div className="text-[42px] font-extrabold text-[#2563eb] mb-2 animate-countUp" style={{ animationDelay: '1s', animationFillMode: 'both' }}>25%</div>
              <div className="text-sm text-[#64748b] font-medium">EV Market Share by 2025</div>
            </div>

            <div className="w-0.5 h-10 bg-[#cbd5e1] hidden md:block" />
            <div className="w-16 h-0.5 bg-[#cbd5e1] md:hidden" />

            <div className="text-center transition-transform duration-300 hover:-translate-y-1">
              <div className="text-[42px] font-extrabold text-[#2563eb] mb-2 animate-countUp" style={{ animationDelay: '1.2s', animationFillMode: 'both' }}>High</div>
              <div className="text-sm text-[#64748b] font-medium">Margin Growth</div>
            </div>

            <div className="w-0.5 h-10 bg-[#cbd5e1] hidden md:block" />
            <div className="w-16 h-0.5 bg-[#cbd5e1] md:hidden" />

            <div className="text-center transition-transform duration-300 hover:-translate-y-1">
              <div className="text-[42px] font-extrabold text-[#2563eb] mb-2 animate-countUp" style={{ animationDelay: '1.4s', animationFillMode: 'both' }}>Capital</div>
              <div className="text-sm text-[#64748b] font-medium">Efficient Model</div>
            </div>
          </div>
        </section>

        {/* EV Market Video Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Seizing a <span className="text-gradient">Massive Market</span> Opportunity
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The global automotive engineering services outsourcing market is expanding from USD 110 billion in 2024
                to an estimated USD 330–340 billion by 2035.
              </p>
            </div>

            {/* Video Container - Full Width */}
            <div className="p-8 md:p-12 rounded-3xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">EV Market Overview</h3>
                  <p className="text-muted-foreground">Exploring the Electric Vehicle Market Landscape</p>
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted">
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src={EVMarketVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* EV Market Stats Section */}
        <section className="py-24 bg-muted/30"> 
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Stats Card */}
              <div className="p-8 rounded-3xl gradient-accent group hover:scale-[1.02] transition-transform duration-500">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <BarChart3 className="w-10 h-10 text-accent-foreground mb-4" />
                    <h3 className="text-5xl font-bold text-accent-foreground mb-2">17M+</h3>
                    <p className="text-accent-foreground/80">EVs sold globally in 2024</p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-accent-foreground/20">
                    <p className="text-3xl font-bold text-accent-foreground">20M+</p>
                    <p className="text-accent-foreground/80 text-sm">Anticipated in 2025</p>
                  </div>
                </div>
              </div>

              {/* EV Sales Chart */}
              <div className="p-8 rounded-3xl bg-card border border-border group hover:border-accent/50 transition-all duration-500">
                <h3 className="text-lg font-bold text-foreground mb-4">Global EV Sales Growth</h3>
                <div className="h-56">
                  <ChartContainer config={chartConfig}>
                    <BarChart data={evSalesData}>
                      <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="sales" radius={[8, 8, 0, 0]}>
                        {evSalesData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={index === evSalesData.length - 1 ? "hsl(var(--accent))" : "hsl(var(--primary))"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ChartContainer>
                </div>
              </div>

              {/* Electric Bus Market */}
              <div className="p-8 rounded-3xl bg-card border border-border group hover:border-accent/50 transition-all duration-500">
                <div className="flex flex-col h-full">
                  <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mb-6">
                    <Bus className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Electric Bus Market Surge</h3>
                  <p className="text-muted-foreground mb-6 flex-1">
                    High-growth segment valued at USD 36–37 billion in 2025, projected to surpass USD 110 billion by 2034.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium">
                      3x Growth by 2034
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium">
                      Asia-Pacific Leader
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* For Partners & Investors - Staggered Cards */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* For Partners */}
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
                <div className="relative p-10 rounded-3xl bg-card border border-border hover:border-accent/50 transition-all duration-500 group">
                  <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">For Partners</h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    Collaborate on co-developing innovative EV platforms, sharing intellectual property,
                    and penetrating high-growth markets to amplify your reach and efficiency.
                  </p>
                  <ul className="space-y-4">
                    {["Co-develop EV platforms", "Share IP & technology", "Access high-growth markets", "Mutual efficiency gains"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-foreground">
                        <CheckCircle className="w-5 h-5 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* For Investors */}
              <div className="relative lg:mt-12">
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
                <div className="relative p-10 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 group">
                  <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">For Investors</h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    Gain exposure to a multi-year growth narrative where engineering outsourcing
                    is evolving from optional to essential, driven by double-digit expansion.
                  </p>
                  <ul className="space-y-4">
                    {["High-margin growth", "Low capex model", "Resilient demand", "Global electrification trends"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-foreground">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* From Concept to Production - Enhanced */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                From Concept to <span className="text-gradient">Production</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Rooted in real-world manufacturing expertise, we ensure every design is optimized
                for seamless assembly-line execution and industrial scalability.
              </p>
            </div>

            {/* Production Process Overview */}
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={mechanicalImage}
                  alt="Advanced Manufacturing and Production Line"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="px-4 py-2 rounded-full bg-accent/90 text-accent-foreground text-sm font-medium">
                    Manufacturing Excellence
                  </span>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <Factory className="w-8 h-8 text-accent mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Industrial-Grade Design</h3>
                  <p className="text-muted-foreground">Every component designed with manufacturing constraints and assembly-line efficiency in mind.</p>
                </div>
                
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <Layers className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Production Scalability</h3>
                  <p className="text-muted-foreground">Scalable processes that transition seamlessly from prototype to high-volume production.</p>
                </div>
                
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <CheckCircle className="w-8 h-8 text-accent mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Quality Assurance</h3>
                  <p className="text-muted-foreground">Rigorous testing and validation at every stage to ensure production readiness.</p>
                </div>
              </div>
            </div>

            {/* Capabilities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
              {capabilities.map((cap, index) => (
                <div
                  key={cap.title}
                  className="p-8 rounded-3xl border border-border bg-card hover:border-accent/50 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center mb-5">
                    <cap.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{cap.title}</h3>
                  <p className="text-muted-foreground">{cap.description}</p>
                </div>
              ))}
            </div>

            {/* Production Line Showcase */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={turnkeyImage}
                alt="Complete Production Line Setup"
                className="w-full h-80 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
              <div className="absolute top-6 left-6">
                <span className="px-6 py-3 rounded-full bg-background/80 backdrop-blur-sm text-foreground font-semibold">
                  End-to-End Production Capability
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Business Model */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                  Capital-Efficient, <span className="text-emerald-600">Scalable Model</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  An asset-light strategy propelled by elite talent, proprietary IP, and streamlined processes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { image: highMarginsImage, title: "High Margins", desc: "Attractive gross margins as OEMs leverage partners to cut fixed R&D expenses" },
                  { image: lowCapexImage, title: "Low Capex", desc: "Growth driven by talent and IP, not capital-intensive assets" },
                  { image: strongCashFlowImage, title: "Strong Cash Flow", desc: "Revenue-to-cash flow conversion as utilization increases" },
                ].map((item, i) => (
                  <div
                    key={item.title}
                    className="p-8 rounded-3xl bg-white border border-slate-200 text-center group hover:border-emerald-200 transition-all duration-300"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5 p-2">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Engagement Timeline */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Join Us in <span className="text-gradient">Shaping the EV Landscape</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We invite prospective partners and investors to engage in our strategic growth initiatives.
              </p>
            </div>

            {/* Timeline */}
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

                {timelineItems.map((item, index) => (
                  <div
                    key={item.phase}
                    className={`relative flex items-start gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background -translate-x-1/2 z-10" />

                    {/* Content */}
                    <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                      <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-3">
                        {item.phase}
                      </span>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Global Reach */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="p-12 rounded-3xl bg-card border border-border">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                  <div className="w-32 h-32 rounded-3xl gradient-accent flex items-center justify-center shrink-0">
                    <Globe className="w-16 h-16 text-accent-foreground" />
                  </div>
                  <div className="flex-1 text-center lg:text-left">
                    <h3 className="text-3xl font-bold text-foreground mb-4">Global Compliance & Reach</h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      Our engineering capabilities are compliant with global standards across Europe, India, and North America—
                      aligned with governmental decarbonization goals and regulatory-driven product evolutions.
                    </p>
                    <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                      {["Europe", "India", "North America", "Asia-Pacific"].map((region) => (
                        <span key={region} className="px-5 py-2 rounded-full bg-muted text-foreground font-medium">
                          {region}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 gradient-accent opacity-90" />
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <Rocket className="w-16 h-16 text-accent-foreground mx-auto mb-8" />
              <h2 className="text-4xl md:text-5xl font-bold text-accent-foreground mb-6">
                Drive Sustainable Innovation Together
              </h2>
              <p className="text-xl text-accent-foreground/80 mb-10">
                Let's capture the immense value in electric mobility. Contact us today to explore
                collaboration opportunities and investment potential.
              </p>
              <div className="flex justify-center">
                <Button size="lg" className="bg-white text-accent hover:bg-white/90" asChild>
                  <Link to="/contact">
                    Start Partnership Discussion <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partnerships;
