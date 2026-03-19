import { Mail, MapPin, Phone } from "lucide-react";
import type { NavigateFn } from "../App";

interface Props {
  navigate: NavigateFn;
}

const QUICK_LINKS = [
  { label: "About the Conference", href: "#about" },
  { label: "Programme Schedule", href: "#schedule" },
  { label: "Registration", href: "#registration" },
  { label: "Contact Us", href: "#footer-contact" },
];

export default function Footer({ navigate }: Props) {
  const year = new Date().getFullYear();

  const handleAnchorClick = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="footer-contact" className="bg-navy-bg text-offwhite/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-moss flex items-center justify-center text-white font-playfair font-bold">
                GG
              </div>
              <div>
                <div className="text-offwhite font-playfair font-bold text-lg leading-tight">
                  GeoConf 2026
                </div>
                <div className="text-xs text-offwhite/50">Platinum Jubilee</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              The Platinum Jubilee International Conference celebrates 75 years
              of the Department of Geology &amp; Geophysics at IIT Kharagpur — a
              landmark in Indian geoscience education.
            </p>
            <div className="inline-flex items-center gap-2 border border-moss/40 text-gold px-3 py-1.5 rounded-full text-xs font-medium">
              ✦ Science for the Sustainable Earth
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-offwhite font-semibold text-lg mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleAnchorClick(href)}
                    className="text-sm hover:text-offwhite transition-colors text-left"
                    data-ocid={`footer.${label.toLowerCase().replace(/\s+/g, "_")}_link`}
                  >
                    → {label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => navigate("/admin")}
                  className="text-sm hover:text-offwhite transition-colors text-left"
                  data-ocid="footer.admin_link"
                >
                  → Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-offwhite font-semibold text-lg mb-5">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>
                  Department of Geology &amp; Geophysics
                  <br />
                  IIT Kharagpur, West Bengal — 721302
                  <br />
                  India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="mailto:conference@gg.iitkgp.ac.in"
                  className="hover:text-offwhite transition-colors"
                >
                  conference@gg.iitkgp.ac.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>+91-3222-283380</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-offwhite/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-offwhite/40">
          <p>
            © {year} Dept. of Geology &amp; Geophysics, IIT Kharagpur. All
            rights reserved.
          </p>
          <p>
            Built with ❤ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-offwhite/70 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
