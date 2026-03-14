import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-narrow mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Heart className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-display text-xl font-bold">Kyanamugera CDC</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Empowering vulnerable children and communities in Kyanamugera Village through education, healthcare, and mentorship since 2008.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", path: "/about" },
                { label: "Programs", path: "/programs" },
                { label: "Sponsor a Child", path: "/sponsor" },
                { label: "Donate", path: "/donate" },
                { label: "Blog", path: "/blog" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Get Involved</h4>
            <ul className="space-y-2">
              {[
                { label: "Volunteer", path: "/contact" },
                { label: "Partner With Us", path: "/contact" },
                { label: "Corporate Sponsorship", path: "/contact" },
                { label: "Contact Us", path: "/contact" },
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                Kyanamugera Village, Kassanda District, Uganda
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Mail className="w-4 h-4 shrink-0" />
                canamugera@yahoo.com
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Phone className="w-4 h-4 shrink-0" />
                +256 779 224 137
                <br />
                +256 782 537 318
                <br />
                +256 773 289 057
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} Kyanamugera Child Development Centre. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
