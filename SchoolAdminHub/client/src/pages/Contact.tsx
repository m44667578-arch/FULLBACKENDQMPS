import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4" data-testid="text-page-title">Contact Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get in touch with us for admissions, inquiries, or any assistance
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-sm text-muted-foreground">
                  Quaid-e-Millat Public School<br />
                  Ameerabad Chourbat, Ghanche District<br />
                  </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-sm text-muted-foreground">
                  Office: +1 (234) 567-890<br />
                  Admission: +1 (234) 567-891
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-muted-foreground">
                  General: info@qmps.edu<br />
                  Admission: admission@qmps.edu<br />
                  Principal: principalqmps@gmail.com
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Office Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Monday - Friday<br />
                  8:00 AM - 4:00 PM<br />
                  Saturday: 8:00 AM - 12:00 PM
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Visit Our Campus</h2>
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-12 text-center">
            <MapPin className="w-16 h-16 mx-auto text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Campus Location</h3>
            <p className="text-muted-foreground">
              Visit us at our campus in Model Town, Education District
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-serif font-bold">Have Questions?</h2>
                <p className="text-muted-foreground">
                  We're here to help! Reach out to us and we'll get back to you as soon as possible.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-center">
                <a
                  href="tel:+1234567890"
                  className="flex items-center justify-center gap-2 p-4 rounded-lg border hover-elevate active-elevate-2"
                  data-testid="link-call-us"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-medium">Call Us</span>
                </a>
                <a
                  href="mailto:info@qmps.edu"
                  className="flex items-center justify-center gap-2 p-4 rounded-lg border hover-elevate active-elevate-2"
                  data-testid="link-email-us"
                >
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-medium">Email Us</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
