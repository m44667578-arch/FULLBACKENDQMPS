import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, UsersRound, Calendar, Image as ImageIcon, Award, ArrowRight, GraduationCap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { SystemSetting, Event, Testimonial } from "@shared/schema";

export default function Home() {
  const { data: settings } = useQuery<SystemSetting[]>({
    queryKey: ["/api/system-settings"],
  });

  const { data: events } = useQuery<Event[]>({
    queryKey: ["/api/events/recent"],
  });

  const { data: testimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials/approved"],
  });

  const studentCount = settings?.find((s) => s.key === "student_count")?.value || "950";
  const staffCount = settings?.find((s) => s.key === "staff_count")?.value || "16";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="font-serif font-bold text-4xl md:text-6xl text-foreground" data-testid="text-hero-title">
              Quaid-e-Millat Public School
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Shaping Tomorrow's Leaders Through Excellence in Education
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link href="/admission">
                <Button size="lg" data-testid="button-apply-now">
                  Apply for Admission
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" data-testid="button-learn-more">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 max-w-xl mx-auto pt-8">
              <Card className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <Users className="w-10 h-10 mx-auto mb-2 text-primary" />
                  <div className="text-3xl font-bold" data-testid="text-student-count">{studentCount}+</div>
                  <div className="text-sm text-muted-foreground">Students Enrolled</div>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <UsersRound className="w-10 h-10 mx-auto mb-2 text-primary" />
                  <div className="text-3xl font-bold" data-testid="text-staff-count">{staffCount}+</div>
                  <div className="text-sm text-muted-foreground">Dedicated Staff</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Explore QMPS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/events">
              <Card className="hover-elevate cursor-pointer h-full" data-testid="card-events">
                <CardContent className="p-6 text-center space-y-3">
                  <Calendar className="w-12 h-12 mx-auto text-primary" />
                  <h3 className="font-semibold text-lg">Events</h3>
                  <p className="text-sm text-muted-foreground">
                    Stay updated with our latest activities and celebrations
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/gallery">
              <Card className="hover-elevate cursor-pointer h-full" data-testid="card-gallery">
                <CardContent className="p-6 text-center space-y-3">
                  <ImageIcon className="w-12 h-12 mx-auto text-primary" />
                  <h3 className="font-semibold text-lg">Gallery</h3>
                  <p className="text-sm text-muted-foreground">
                    Explore moments captured from our vibrant campus life
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/testimonials">
              <Card className="hover-elevate cursor-pointer h-full" data-testid="card-testimonials">
                <CardContent className="p-6 text-center space-y-3">
                  <Award className="w-12 h-12 mx-auto text-primary" />
                  <h3 className="font-semibold text-lg">Testimonials</h3>
                  <p className="text-sm text-muted-foreground">
                    Hear from our students, parents, and alumni
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/admission">
              <Card className="hover-elevate cursor-pointer h-full" data-testid="card-admission">
                <CardContent className="p-6 text-center space-y-3">
                  <GraduationCap className="w-12 h-12 mx-auto text-primary" />
                  <h3 className="font-semibold text-lg">Admission</h3>
                  <p className="text-sm text-muted-foreground">
                    Join our community of learners and achievers
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Events */}
      {events && events.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-serif font-bold">Recent Events</h2>
              <Link href="/events">
                <Button variant="ghost" data-testid="button-view-all-events">
                  View All <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.slice(0, 3).map((event) => (
                <Card key={event.id} className="overflow-hidden hover-elevate" data-testid={`card-event-${event.id}`}>
                  {event.mediaUrl && event.mediaType === "image" && (
                    <div className="aspect-video bg-muted relative overflow-hidden">
                      <img
                        src={event.mediaUrl}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardContent className="p-6 space-y-2">
                    <h3 className="font-semibold text-lg" data-testid={`text-event-title-${event.id}`}>{event.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {event.description}
                    </p>
                    {event.eventDate && (
                      <p className="text-xs text-muted-foreground">
                        {new Date(event.eventDate).toLocaleDateString()}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">What People Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.slice(0, 4).map((testimonial) => (
                <Card key={testimonial.id} className="hover-elevate" data-testid={`card-testimonial-${testimonial.id}`}>
                  <CardContent className="p-6 space-y-4">
                    <p className="text-muted-foreground italic">"{testimonial.message}"</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold" data-testid={`text-testimonial-name-${testimonial.id}`}>{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground capitalize">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
