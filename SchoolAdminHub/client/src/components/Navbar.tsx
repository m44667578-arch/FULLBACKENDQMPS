import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, GraduationCap } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Gallery", path: "/gallery" },
    { label: "Events", path: "/events" },
    { label: "Admission", path: "/admission" },
    { label: "Contact", path: "/contact" },
    { label: "Testimonials", path: "/testimonials" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover-elevate rounded-md px-3 py-2" data-testid="link-home">
            <GraduationCap className="w-8 h-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg leading-none">QMPS</span>
              <span className="text-xs text-muted-foreground leading-none">Excellence in Education - Enter To Learn, Leave To Lead</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover-elevate ${
                  isActive(item.path)
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground"
                }`}
                data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" onClick={() => window.location.href = '/login'} data-testid="button-login">
              Login
            </Button>
            <Button onClick={() => window.location.href = '/signup'} data-testid="button-signup">
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-menu">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2 rounded-md text-sm font-medium hover-elevate ${
                      isActive(item.path)
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground"
                    }`}
                    data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t">
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => { setOpen(false); window.location.href = '/login'; }}
                    data-testid="button-mobile-login"
                  >
                    Login
                  </Button>
                  <Button
                    className="w-full"
                    onClick={() => { setOpen(false); window.location.href = '/signup'; }}
                    data-testid="button-mobile-signup"
                  >
                    Sign Up
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
