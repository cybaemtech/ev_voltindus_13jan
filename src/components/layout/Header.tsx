import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

import voltLogo from "@/assets/FINAL VOLT INDUS LOGO (002).png";

const solutionsItems = [
  {
    title: "Manufacturing",
    description: "Advanced engineering solutions for production optimization",
    href: "/solutions#manufacturing",
  },
  {
    title: "IT / Technology",
    description: "Software-hardware integration and IT infrastructure",
    href: "/solutions#it",
  },
  {
    title: "Automotive",
    description: "Embedded systems and mechanical design for automotive",
    href: "/solutions#automotive",
  },
];

// About is now a single page - no dropdown needed

const navigation = [
  { name: "Capabilities", href: "/capabilities" },
  { name: "Partnerships", href: "/partnerships" },
  { name: "Careers", href: "/careers" },
  // { name: "Investors", href: "/investors" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-b border-border">
      <nav className="container mx-auto flex items-center justify-between py-2 px-1 lg:px-8">
        {/* Logo */}
<Link to="/" className="flex items-center">
  <img
    src={voltLogo}
    alt="Volt Indus"
    className="h-20 sm:h-20 lg:h-20 w-auto object-contain"
    loading="eager"
  />
</Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center">
          <NavigationMenu>
            <NavigationMenuList className="gap-0.5">
              {/* Solutions Dropdown */}
              {/* <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9 px-3 text-sm font-medium text-muted-foreground hover:text-foreground bg-transparent hover:bg-muted data-[state=open]:bg-muted">
                  Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-2 p-4 bg-popover">
                    {solutionsItems.map((item) => (
                      <li key={item.title}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={item.href}
                            className="block select-none rounded-lg p-3 leading-none no-underline outline-none transition-colors hover:bg-muted focus:bg-muted"
                          >
                            <div className="text-sm font-semibold text-foreground mb-1">
                              {item.title}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {item.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                    <li className="border-t border-border pt-2 mt-1">
                      <NavigationMenuLink asChild>
                        <Link
                          to="/solutions"
                          className="flex items-center gap-1 text-sm font-medium text-accent hover:underline p-2"
                        >
                          View all solutions
                          <ChevronDown className="w-3 h-3 -rotate-90" />
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem> */}

              {/* Regular Links */}
              <NavigationMenuItem>
                <Link
                  to="/"
                  className={cn(
                    "h-9 px-3 text-sm font-medium transition-colors inline-flex items-center rounded-md",
                    location.pathname === "/"
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  Home
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/capabilities"
                  className={cn(
                    "h-9 px-2 text-sm font-medium transition-colors inline-flex items-center rounded-md",
                    location.pathname === "/capabilities"
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  Our Capabilities
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/partnerships"
                  className={cn(
                    "h-9 px-3 text-sm font-medium transition-colors inline-flex items-center rounded-md",
                    location.pathname === "/partnerships"
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  What's in for our Investors & Partners?
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/careers"
                  className={cn(
                    "h-9 px-3 text-sm font-medium transition-colors inline-flex items-center rounded-md",
                    location.pathname === "/careers"
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  Careers
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/about"
                  className={cn(
                    "h-9 px-3 text-sm font-medium transition-colors inline-flex items-center rounded-md",
                    location.pathname === "/about"
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  About Us
                </Link>
              </NavigationMenuItem>

              {/* <NavigationMenuItem>
                <Link
                  to="/contact"
                  className={cn(
                    "h-9 px-3 text-sm font-medium transition-colors inline-flex items-center rounded-md",
                    location.pathname === "/contact"
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  Contact Us
                </Link>
              </NavigationMenuItem> */}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Button variant="accent" size="default" asChild>
            <Link to="/contact">
              {location.pathname === "/contact" ? "Partner With Us" : "Contact Us"}
            </Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg hover:bg-muted"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <div className="container mx-auto py-4 px-4 flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location.pathname === "/"
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              Home
            </Link>
            <Link
              to="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              Solutions
            </Link>
            <Link
              to="/capabilities"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location.pathname === "/capabilities"
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              Our Capabilities
            </Link>
            <Link
              to="/partnerships"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location.pathname === "/partnerships"
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              What's in for our Investors & Partners?
            </Link>
            <Link
              to="/careers"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location.pathname === "/careers"
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              Careers
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location.pathname === "/about"
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location.pathname === "/contact"
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              Contact Us
            </Link>
            <Button variant="accent" className="mt-4" asChild>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                {location.pathname === "/contact" ? "Partner With Us" : "Contact Us"}
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
