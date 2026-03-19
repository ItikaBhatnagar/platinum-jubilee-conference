import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { NavigateFn } from "../App";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Schedule", href: "#schedule" },
  { label: "Registration", href: "#registration" },
];

interface Props {
  navigate: NavigateFn;
}

export default function Navbar({ navigate }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchorClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-xs" : "bg-white"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16"
        aria-label="Main navigation"
      >
        {/* Logo / Brand */}
        <button
          type="button"
          onClick={() => handleAnchorClick("#hero")}
          className="flex items-center gap-3 group"
          data-ocid="nav.logo_button"
        >
          <div className="w-9 h-9 rounded-full bg-moss flex items-center justify-center text-white font-playfair font-bold text-sm flex-shrink-0">
            GG
          </div>
          <div className="text-left">
            <div className="text-xs text-muted-foreground leading-tight font-medium">
              IIT Kharagpur
            </div>
            <div className="text-sm font-semibold text-foreground leading-tight font-playfair">
              GeoConf 2026
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => handleAnchorClick(link.href)}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted"
              data-ocid={`nav.${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </button>
          ))}
          <div className="ml-3 flex items-center gap-2">
            <Button
              onClick={() => handleAnchorClick("#registration")}
              className="bg-moss hover:bg-moss-light text-white rounded-full px-5 h-8 text-sm"
              data-ocid="nav.register_button"
            >
              Register
            </Button>
            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground border border-border rounded-md transition-colors"
              data-ocid="nav.admin_link"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-foreground hover:bg-muted"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.mobile_menu_toggle"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 pb-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => handleAnchorClick(link.href)}
              className="block w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              data-ocid={`nav.mobile_${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <Button
              onClick={() => handleAnchorClick("#registration")}
              className="w-full bg-moss hover:bg-moss-light text-white rounded-full"
              data-ocid="nav.mobile_register_button"
            >
              Register Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
