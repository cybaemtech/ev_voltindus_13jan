import { Link } from "react-router-dom";
import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import voltLogo from "@/assets/FINAL VOLT INDUS LOGO (002).png";

const footerLinks = {
  solutions: [
    { name: "Manufacturing" },
    { name: "IT/Technology" },
    { name: "Embedded Systems" },
    { name: "Mechanical Design" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Capabilities", href: "/capabilities" },
    { name: "Partnerships", href: "/partnerships" },
    { name: "Careers", href: "/careers" },
  ],
  partnerships: [
    { name: "Technology Partners", href: "/partnerships" },
    { name: "Collaboration", href: "/partnerships#collaboration" },
    { name: "Success Stories", href: "/partnerships#success" },
    { name: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="relative text-black">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[300px] rounded-full bg-accent/5 blur-3xl"></div>
      <div className="container mx-auto px-2 sm:px-3 py-2 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2">
          {/* Brand */}
          <div className="lg:col-span-2 opacity-0 animate-[slideInUp_0.8s_ease-out_0.1s_forwards]">
            <Link to="/" className="inline-block mb-3 p-1">
              <img
                src={voltLogo}
                alt="Volt Indus Logo"
                className="h-25"
                style={{ width: '150px', imageRendering: 'crisp-edges' }}
              />
            </Link>
            <p className="text-black mb-1 max-w-sm transition-all duration-300 hover:text-gray-800">
              Advanced engineering expertise in R&D and design. Your trusted technology partner for innovative embedded and mechanical solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                <Linkedin className="w-5 h-5 transition-transform duration-300 hover:scale-110" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                <Twitter className="w-5 h-5 transition-transform duration-300 hover:scale-110" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                <Mail className="w-5 h-5 transition-transform duration-300 hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div className="pt-4 px-2 opacity-0 animate-[slideInUp_0.8s_ease-out_0.3s_forwards]">
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider transition-colors duration-300 hover:text-accent">Solutions</h4>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link, index) => (
                <li key={link.name} className="transform transition-all duration-300 hover:translate-x-1">
                  <span className="text-black hover:text-accent transition-all duration-300 text-sm relative group">
                    <span className="relative z-10">{link.name}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="pt-4 px-2 opacity-0 animate-[slideInUp_0.8s_ease-out_0.5s_forwards]">
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider transition-colors duration-300 hover:text-accent">About</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={link.name} className="transform transition-all duration-300 hover:translate-x-1">
                  <Link
                    to={link.href}
                    className="text-black hover:text-accent transition-all duration-300 text-sm relative group"
                  >
                    <span className="relative z-10">{link.name}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="pt-4 px-2 opacity-0 animate-[slideInUp_0.8s_ease-out_0.7s_forwards]">
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider transition-colors duration-300 hover:text-accent">Connect</h4>
            <ul className="space-y-2">
              
              <li className="flex items-center gap-2 text-black text-sm transform transition-all duration-300 hover:translate-x-1 hover:text-accent group">
                <Phone className="w-4 h-4 transition-all duration-300 group-hover:scale-110" />
                <span className="transition-all duration-300 group-hover:text-accent">+91 8722056666</span>
              </li>
              <li className="flex items-center gap-2 text-black text-sm transform transition-all duration-300 hover:translate-x-1 hover:text-accent group">
                <Mail className="w-4 h-4 transition-all duration-300 group-hover:scale-110" />
                <span className="transition-all duration-300 group-hover:text-accent">info@voltindusev.com</span>
              </li>
              <li className="flex items-start gap-2 text-black text-sm transform transition-all duration-300 hover:translate-x-1 hover:text-accent group">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover:scale-110" />
                <div className="leading-relaxed transition-all duration-300 group-hover:text-accent">
                  101, Richmond Rd,<br />
                  Shanthala Nagar,<br />
                  Langford Gardens,<br />
                  Bengaluru,<br />
                  Karnataka – 560025
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 mt-4 pt-3 flex flex-col md:flex-row justify-between items-center gap-4 opacity-0 animate-[slideInUp_0.8s_ease-out_0.9s_forwards]">
          <p className="text-gray-900 text-sm transition-all duration-300 hover:text-gray-700">
            © 2024 Volt Indus. All rights reserved by{"  "}
            <a 
              href="https://cybaemtech.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-green-900 hover:text-green-800 transition-all duration-300 underline transform hover:scale-105 inline-block"
            >
              cybaemtech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
