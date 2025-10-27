import { Link } from "wouter";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-serif font-bold text-lg">QMPS</h3>
                <p className="text-sm text-muted-foreground">Quaid-e-Millat Public School Ameerabad</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Committed to excellence in education, nurturing young minds for a better tomorrow, since 1999.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block"
                  data-testid="link-footer-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/admission"
                  className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block"
                  data-testid="link-footer-admission"
                >
                  Admission
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block"
                  data-testid="link-footer-events"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block"
                  data-testid="link-footer-gallery"
                >
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Model Town, Education District</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-foreground" data-testid="link-phone">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="mailto:info@qmps.edu" className="text-muted-foreground hover:text-foreground" data-testid="link-email">
                  info@qmps.edu
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Quaid-e-Millat Public School Ameerabad. All rights reserved. <strong>Developed By : MALIK SHERAZ HADI - AI Specialist and Web Ddeveloper</strong></p>
        </div>
      </div>
    </footer>
  );
}
