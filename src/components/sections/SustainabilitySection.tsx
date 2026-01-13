import { Leaf, Sun, Recycle, Target } from "lucide-react";
import greenEngineeringImage from "@/assets/green-engineering.png";

const goals = [
  { icon: Target, text: "Carbon neutral operations by 2030" },
  { icon: Sun, text: "100% renewable energy usage" },
  { icon: Leaf, text: "Sustainable design principles" },
  { icon: Recycle, text: "Zero-waste manufacturing support" },
];

export function SustainabilitySection() {
  return (
    <section className="py-24 bg-green-light/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
              Environmental Commitment
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Commitment to Sustainability
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our dedication to green energy and sustainable engineering
              practices drives innovation across all our projects. We integrate
              environmental responsibility into every solution we deliver.
            </p>

            <div className="space-y-4">
              {goals.map((goal) => (
                <div
                  key={goal.text}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <goal.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-medium text-foreground">{goal.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
              <img
                src={greenEngineeringImage}
                alt="Green Engineering - Building a Sustainable Future Through Innovative Technology Solutions"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-accent/20 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-accent/10 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
