import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="gradient-maroon text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="The Momosa Hub" className="h-16 w-16 object-contain" />
              <div>
                <h3 className="font-display text-xl font-bold">The Momosa Hub</h3>
                <p className="text-sm opacity-80">Steam | Fry | Enjoy</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Bangalore's fastest-growing momo chain. From 1 stall to 50+ stalls by 2026.
              Join our delicious journey!
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Our Menu", path: "/menu" },
                { name: "Franchise", path: "/franchise" },
                { name: "Blog", path: "/blog" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm opacity-80">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                <span>Raghuvanahalli, Bangalore, Karnataka, India - 560049</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Phone className="h-5 w-5 shrink-0" />
                <span>+91 91543 72414 | +91 88846 66875</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Mail className="h-5 w-5 shrink-0" />
                <span>Contact@themomosahub.com</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Follow Us</h4>
            <p className="text-sm opacity-80">
              Stay connected for the latest updates, offers, and momo love!
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/themomosahub"
                className="h-10 w-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-secondary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} The Momosa Hub. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm opacity-60 hover:opacity-100 transition-opacity">
              Privacy Policy
            </a>
            <a href="#" className="text-sm opacity-60 hover:opacity-100 transition-opacity">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;