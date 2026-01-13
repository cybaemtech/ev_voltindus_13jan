import { Wrench, Zap, Handshake } from "lucide-react";

const values = [
  {
    icon: Wrench,
    title: "R&D & Design Services",
    description:
      "End-to-end development from concept to production with comprehensive design and engineering support.",
  },
  {
    icon: Zap,
    title: "Technology Expertise",
    description:
      "Advanced capabilities in embedded systems, mechanical design, and manufacturing technology integration.",
  },
  {
    icon: Handshake,
    title: "Trusted Partner",
    description:
      "We're not an OEM competitor—we enhance your capabilities through collaborative engineering partnerships.",
  },
];

export function ValuePropsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Partner With Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We bring decades of engineering excellence to help you build better
            products faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <value.icon className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
