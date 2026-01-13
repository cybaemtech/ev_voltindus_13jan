import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const job = searchParams.get('job');
    const department = searchParams.get('department');
    const location = searchParams.get('location');
    const jobType = searchParams.get('type');

    if (job && department && location && jobType) {
      setFormData(prev => ({
        ...prev,
        subject: `Application for ${job}`,
      }));
    } else if (searchParams.get('type') === 'general-application') {
      setFormData(prev => ({
        ...prev,
        subject: "General Application - Resume Submission",
      }));
    }

    // Scroll to contact form if coming from job application
    if (job || searchParams.get('type') === 'general-application') {
      setTimeout(() => {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
          contactForm.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('company', formData.company);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);
      
      // Add resume file if it exists
      const resumeInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (resumeInput?.files?.[0]) {
        formDataToSend.append('resume', resumeInput.files[0]);
      }

      const response = await fetch('/contact_handler.php', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message Sent!",
          description: "Thank you for your inquiry. We'll get back to you within 24-48 hours.",
        });
        setFormData({ name: "", email: "", company: "", subject: "", message: "" });
        
        // Reset file input
        if (resumeInput) {
          resumeInput.value = '';
        }
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact us directly at info@voltindusev.com",
        variant: "destructive",
      });
    }
  };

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
                <Mail className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">Let's Connect</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight">
                {searchParams.get('job') ? (
                  <>Apply for <span className="text-gradient">{searchParams.get('job')}</span></>
                ) : searchParams.get('type') === 'general-application' ? (
                  <>Submit Your <span className="text-gradient">Resume</span></>
                ) : (
                  <>Get In <span className="text-gradient">Touch</span></>
                )}
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                {searchParams.get('job') ? (
                  `Join our ${searchParams.get('department')} team in ${searchParams.get('location')}`
                ) : searchParams.get('type') === 'general-application' ? (
                  "We'll keep your information on file for future opportunities"
                ) : (
                  "Ready to discuss your next project? We'd love to hear from you."
                )}
              </p>
            </div>
          </div>
        </section>


        {/* Contact Form & Info */}
        <section id="contact-form" className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Form */}
              <div className="transform transition-all duration-700 hover:scale-[1.01]">
                <h2 className="text-2xl font-bold text-foreground mb-6 relative">
                  <span className="relative z-10">
                    {searchParams.get('job') || searchParams.get('type') === 'general-application' 
                      ? 'Submit Your Application' 
                      : 'Send us a Message'
                    }
                  </span>
                  <div className="absolute bottom-0 left-0 w-20 h-1 bg-gradient-to-r from-accent to-primary rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="group">
                      <label className="block text-sm font-medium text-foreground mb-2 transition-colors duration-300 group-focus-within:text-accent">Name *</label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="transition-all duration-300 border-border focus:border-accent focus:ring-2 focus:ring-accent/20 hover:border-accent/50"
                      />
                    </div>
                    <div className="group">
                      <label className="block text-sm font-medium text-foreground mb-2 transition-colors duration-300 group-focus-within:text-accent">Email *</label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className="transition-all duration-300 border-border focus:border-accent focus:ring-2 focus:ring-accent/20 hover:border-accent/50"
                      />
                    </div>
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-foreground mb-2 transition-colors duration-300 group-focus-within:text-accent">Company</label>
                    <Input
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Your company name"
                      className="transition-all duration-300 border-border focus:border-accent focus:ring-2 focus:ring-accent/20 hover:border-accent/50"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-foreground mb-2 transition-colors duration-300 group-focus-within:text-accent">Subject *</label>
                    <Input
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="How can we help?"
                      className="transition-all duration-300 border-border focus:border-accent focus:ring-2 focus:ring-accent/20 hover:border-accent/50"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-foreground mb-2 transition-colors duration-300 group-focus-within:text-accent">Message *</label>
                    <Textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={searchParams.get('job') ? "Tell us about your experience and why you're interested in this position..." : "Tell us about your project..."}
                      className="transition-all duration-300 border-border focus:border-accent focus:ring-2 focus:ring-accent/20 hover:border-accent/50 resize-none"
                    />
                  </div>
                  
                  {(searchParams.get('job') || searchParams.get('type') === 'general-application') && (
                    <div className="group">
                      <label className="block text-sm font-medium text-foreground mb-2 transition-colors duration-300 group-focus-within:text-accent">Resume/CV</label>
                      <Input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="transition-all duration-300 border-border focus:border-accent focus:ring-2 focus:ring-accent/20 hover:border-accent/50 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-accent-foreground hover:file:bg-accent/80"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
                    </div>
                  )}
                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    className="w-full md:w-auto transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 group"
                  >
                    <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="ml-2">
                      {searchParams.get('job') || searchParams.get('type') === 'general-application' 
                        ? 'Submit Application' 
                        : 'Send Message'
                      }
                    </span>
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="transform transition-all duration-700 hover:scale-[1.01]">
                <h2 className="text-2xl font-bold text-foreground mb-6 relative">
                  <span className="relative z-10">Contact Information</span>
                  <div className="absolute bottom-0 left-0 w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </h2>
                <div className="space-y-6 mb-12">
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 border border-transparent hover:border-accent/30 transition-all duration-300 hover:shadow-md group">
                    <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">Email</h3>
                      <p className="text-muted-foreground hover:text-accent transition-colors duration-300 cursor-pointer">info@voltindusev.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 border border-transparent hover:border-accent/30 transition-all duration-300 hover:shadow-md group">
                    <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">Phone</h3>
                      <a href="tel:+918722056666" className="text-muted-foreground hover:text-accent transition-colors duration-300 cursor-pointer">
                        +91 8722056666
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 border border-transparent hover:border-accent/30 transition-all duration-300 hover:shadow-md group">
                    <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Office</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        101, Richmond Rd,<br />
                        Shanthala Nagar,<br />
                        Langford Gardens,<br />
                        Bengaluru,<br />
                        Karnataka – 560025
                      </p>
                    </div>
                  </div>
                </div>

                {/* Embedded Google Map for Bengaluru, Karnataka */}
                <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-xl transition-all duration-300">
                  <iframe
                  src="https://www.google.com/maps?q=101+Richmond+Rd,+Shanthala+Nagar,+Langford+Gardens,+Bengaluru+560025&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location - 101 Richmond Road, Bengaluru"
                ></iframe>

                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
