import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TrendingUp, Link2, Users, ArrowRight } from "lucide-react";

const audiences = [
  {
    icon: TrendingUp,
    title: "For Investors",
    description:
      "Explore growth opportunities in advanced engineering technology and innovation-driven solutions.",
    cta: "Explore Investment",
    href: "/investors",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Link2,
    title: "For Technology Partners",
    description:
      "Collaborate on innovative R&D projects and leverage our engineering expertise for your success.",
    cta: "Start Partnership",
    href: "/partnerships",
    color: "from-accent to-green-dark",
  },
  {
    icon: Users,
    title: "For Engineering Talent",
    description:
      "Join our team of experts working on cutting-edge technology and innovative engineering solutions.",
    cta: "View Careers",
    href: "/careers",
    color: "from-purple-500 to-purple-600",
  },
];

export function AudiencesSection() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Who We Serve
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored pathways for investors, partners, and talent to engage with
            our engineering excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {audiences.map((audience, index) => (
            <div
              key={audience.title}
              className="group relative p-8 rounded-2xl bg-card border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Gradient accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${audience.color}`}
              />

              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <audience.icon className="w-8 h-8 text-accent" />
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3">
                {audience.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {audience.description}
              </p>

              <Button variant="accent-outline" asChild>
                <Link to={audience.href}>
                  {audience.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
