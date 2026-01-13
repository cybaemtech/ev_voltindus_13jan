import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Rocket } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-accent opacity-90" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <Rocket className="w-16 h-16 text-accent-foreground mx-auto mb-8" />
          <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-6">
            Ready to Leverage Our Expertise?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8">
            Let's discuss how our engineering expertise can support your
            technology initiatives and drive innovation for your business.
          </p>

          <Button size="lg" className="bg-white text-accent hover:bg-white/90" asChild>
            <Link to="/contact">
              <MessageSquare className="w-5 h-5" />
              Start a Conversation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
