import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Upload } from "lucide-react";

export function CareersCtaSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden gradient-hero p-12 md:p-16">
          {/* Content */}
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
              We're Hiring
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Join Our Engineering Team
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              We're looking for talented engineers to work on innovative projects
              and cutting-edge technology solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/careers">
                  View Open Positions
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/careers#submit">
                  <Upload className="w-5 h-5" />
                  Submit Your Resume
                </Link>
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
}
