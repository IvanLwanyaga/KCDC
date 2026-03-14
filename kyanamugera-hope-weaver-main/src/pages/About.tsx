import AnimatedSection from "@/components/AnimatedSection";
import { Heart, Eye, Target, Shield, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const values = [
  { icon: <Heart className="w-6 h-6" />, title: "Compassion", description: "We approach every child with love, dignity, and care." },
  { icon: <Shield className="w-6 h-6" />, title: "Integrity", description: "Full transparency in everything we do with your support." },
  { icon: <Users className="w-6 h-6" />, title: "Community", description: "We believe in empowering families, not just individuals." },
  { icon: <Target className="w-6 h-6" />, title: "Impact", description: "Every program is designed for measurable, lasting change." },
  { icon: <BookOpen className="w-6 h-6" />, title: "Education", description: "Knowledge is the foundation of every child's future." },
  { icon: <Eye className="w-6 h-6" />, title: "Accountability", description: "We steward every donation with care and responsibility." },
];

const timeline = [
  { year: "2008", event: "KCDC founded by community leaders in Kyanamugera Village" },
  { year: "2010", event: "Launched first education sponsorship program for local children" },
  { year: "2012", event: "Health & nutrition support begins through clinic partnerships" },
  { year: "2016", event: "Youth mentorship program launches for secondary students" },
  { year: "2020", event: "Community development initiatives expand to nearby villages" },
  { year: "2024", event: "Surpassed 500 children supported through sponsors and donors" },
  { year: "2026", event: "Continuing to serve with 12 active programs and growing impact" },
];

const team = [
  { name: "Sarah Kemigisha", role: "Project Director", bio: "Sarah leads overall strategy and coordinates all program activities in the field." },
  { name: "Emanuel Ssebagala", role: "Program Coordinator", bio: "Emanuel manages education, health, and mentorship programs across the centre." },
  { name: "Kitibwa Tina", role: "Community Liaison", bio: "Tina connects families, volunteers and local partners to build lasting support networks." },
  { name: "Rev. Peter Mugisha", role: "Founder & Advisor", bio: "Peter continues to guide KCDC with deep roots in the community and a heart for children." },
];

const About = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">About Us</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              Our Story of Hope & Transformation
            </h1>
            <p className="text-primary-foreground/80 mt-4 max-w-2xl mx-auto text-lg">
              Since 2008, Kyanamugera Child Development Centre has been a beacon of hope for vulnerable children in Kassanda District, Uganda.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <AnimatedSection>
              <div className="bg-card rounded-xl p-8 shadow-card h-full">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To empower vulnerable children from early childhood through young adulthood by providing comprehensive education support, healthcare assistance, mentorship, and community development — equipping them to become self-sufficient leaders who transform their communities.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="bg-card rounded-xl p-8 shadow-card h-full">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A world where every child in Kyanamugera Village and beyond has equal access to quality education, healthcare, and opportunities — regardless of their family's economic circumstances. We envision thriving, self-sustaining communities led by empowered youth.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.08}>
                <div className="bg-card rounded-xl p-6 shadow-card text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-3">
                    {v.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">{v.title}</h3>
                  <p className="text-muted-foreground text-sm">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-2xl">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Our Journey</h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />
            {timeline.map((item, i) => (
              <AnimatedSection key={item.year} delay={i * 0.08}>
                <div className={`relative pl-12 md:pl-0 mb-8 md:flex ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="md:w-1/2 md:px-8">
                    <div className={`${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <span className="text-accent font-bold font-display text-lg">{item.year}</span>
                      <p className="text-muted-foreground text-sm mt-1">{item.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-2.5 md:left-1/2 top-1 w-3 h-3 rounded-full bg-accent md:-translate-x-1.5" />
                  <div className="md:w-1/2" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Leadership Team</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.08}>
                <div className="bg-card rounded-xl p-6 shadow-card text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-accent text-sm font-medium">{member.role}</p>
                  <p className="text-muted-foreground text-sm mt-2">{member.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-primary-foreground">
              Be Part of Our Story
            </h2>
            <p className="text-primary-foreground/80 mt-3 max-w-lg mx-auto">
              Join hundreds of supporters who believe every child deserves a chance.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Button variant="hero" size="lg" asChild>
                <Link to="/donate"><Heart className="w-5 h-5" /> Donate Now</Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/contact">Get Involved</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default About;
