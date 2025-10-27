import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Award } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4" data-testid="text-page-title">About Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building a foundation of excellence since our inception
          </p>
        </div>
      </section>

      {/* History */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold">Our History</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Quaid-e-Millat Public School (QMPS) was established with a vision to provide holistic education that nurtures not just academic excellence but also character development and life skills.
                </p>
                <p>
                  From our humble beginnings, we have grown into one of the most respected educational institutions in the region, with over 950 students and a dedicated team of 16+ experienced educators.
                </p>
                <p>
                  Our campus is equipped with modern facilities, including well-equipped laboratories, a comprehensive library, sports facilities, and technology-enabled classrooms that foster an environment conducive to learning and growth.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg aspect-square flex items-center justify-center">
              <div className="text-center p-8">
                <Award className="w-24 h-24 mx-auto text-primary mb-4" />
                <p className="text-lg font-semibold">Excellence in Education</p>
                <p className="text-muted-foreground">Since Establishment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Motive */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Vision & Motive</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be a center of educational excellence that empowers students with knowledge, skills, and values to become responsible global citizens and leaders of tomorrow.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Foster critical thinking and creativity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Nurture moral and ethical values</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Promote holistic development</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Our Motive</h3>
                <p className="text-muted-foreground">
                  To provide quality education accessible to all, creating an inclusive learning environment where every student can discover their potential and achieve their dreams.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Maintain high academic standards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Build strong character and integrity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Prepare students for future challenges</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {["Excellence", "Integrity", "Innovation", "Compassion"].map((value) => (
              <Card key={value} className="hover-elevate text-center">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">{value[0]}</div>
                  <h3 className="font-semibold">{value}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
