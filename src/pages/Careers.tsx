import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Clock, Briefcase, Users, Rocket, Heart, GraduationCap } from "lucide-react";

const benefits = [
  { icon: Rocket, title: "Innovation", description: "Work on cutting-edge technology" },
  { icon: GraduationCap, title: "Growth", description: "Continuous learning opportunities" },
  { icon: Heart, title: "Work-Life", description: "Flexible work arrangements" },
  { icon: Users, title: "Team", description: "Collaborative environment" },
];

const openings = [
  {
    title: "Senior Embedded Engineer",
    department: "Engineering",
    location: "Bangalore, India",
    type: "Full-time",
  },
  {
    title: "Mechanical Design Engineer",
    department: "Engineering",
    location: "Bangalore, India",
    type: "Full-time",
  },
  {
    title: "Project Manager - R&D",
    department: "Project Management",
    location: "Bangalore, India",
    type: "Full-time",
  },
  {
    title: "Firmware Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section - Theme Statement */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl" />

          <div className="container mx-auto px-4 lg:px-8 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">Join Our Team</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight">
                Build the <span className="text-gradient">Future</span> with Us
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Where innovation meets opportunity in electric mobility
              </p>
            </div>
          </div>
        </section>


        {/* Benefits */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Why Work With Us
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="text-center p-6 rounded-2xl bg-muted/50">
                  <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section id="openings" className="py-24 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Open Positions
            </h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {openings.map((job, index) => (
                <div key={index} className="p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" /> {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {job.type}
                        </span>
                      </div>
                    </div>
                    <Button variant="accent" asChild>
                      <Link to={`/contact?job=${encodeURIComponent(job.title)}&department=${encodeURIComponent(job.department)}&location=${encodeURIComponent(job.location)}&type=${encodeURIComponent(job.type)}`}>Apply Now</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Submit Resume */}
        <section id="submit" className="py-24 bg-green-light/30">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Don't See a Fit?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Submit your resume and we'll reach out when a suitable position opens up.
            </p>
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact?type=general-application">Submit Your Resume</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;
