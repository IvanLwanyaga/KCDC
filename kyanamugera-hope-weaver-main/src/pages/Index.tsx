import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ImpactCounter from "@/components/ImpactCounter";
import ProgramCard from "@/components/ProgramCard";
import SponsorCard from "@/components/SponsorCard";
import TransparencySection from "@/components/TransparencySection";

const heroImage = "https://images.pexels.com/photos/1833335/pexels-photo-1833335.jpeg?auto=compress&cs=tinysrgb&w=1600";
const educationImg = "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=1600";
const healthImg = "https://images.pexels.com/photos/3991611/pexels-photo-3991611.jpeg?auto=compress&cs=tinysrgb&w=1600";
const mentorshipImg = "https://images.pexels.com/photos/5905714/pexels-photo-5905714.jpeg?auto=compress&cs=tinysrgb&w=1600";
const communityImg = "https://images.pexels.com/photos/1134146/pexels-photo-1134146.jpeg?auto=compress&cs=tinysrgb&w=1600";
const child1 = "https://images.pexels.com/photos/2077686/pexels-photo-2077686.jpeg?auto=compress&cs=tinysrgb&w=800";
const child2 = "https://images.pexels.com/photos/837140/pexels-photo-837140.jpeg?auto=compress&cs=tinysrgb&w=800";
const child3 = "https://images.pexels.com/photos/2372870/pexels-photo-2372870.jpeg?auto=compress&cs=tinysrgb&w=800";

const Index = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Children learning at Kyanamugera" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/30" />
        </div>

        <div className="relative z-10 container-narrow mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-accent font-semibold text-sm uppercase tracking-wider mb-4"
            >
              Kyanamugera Child Development Centre
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-background leading-tight"
            >
              Every Child Deserves a Chance to{" "}
              <span className="text-gradient-warm">Thrive</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-background/80 text-lg mt-5 max-w-lg leading-relaxed"
            >
              We empower vulnerable children in Kyanamugera Village through education, healthcare, and mentorship — transforming lives from early childhood to young adulthood.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Button variant="hero" size="lg" asChild>
                <Link to="/donate">
                  <Heart className="w-5 h-5" />
                  Donate Now
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/sponsor">Sponsor a Child</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding bg-card">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <ImpactCounter end={500} label="Children Supported" icon={<Heart className="w-6 h-6" />} />
            <ImpactCounter end={260} label="Families Reached" icon={<Users className="w-6 h-6" />} />
            <ImpactCounter end={18} label="Years of Service" suffix="+" icon={<BookOpen className="w-6 h-6" />} />
            <ImpactCounter end={12} label="Active Programs" icon={<ArrowRight className="w-6 h-6" />} />
          </div>
        </div>
      </section>

      {/* Mission Introduction */}
      <section className="section-padding">
        <div className="container-narrow mx-auto text-center max-w-3xl">
          <AnimatedSection>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Our Mission</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Building Brighter Futures, One Child at a Time
            </h2>
            <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
              Since 2008, Kyanamugera Child Development Centre has supported over 500 children in Kyanamugera Village, Kassanda District, Uganda. Through education, healthcare, and mentorship programs, we walk alongside children and their families on the journey from vulnerability to self-sufficiency.
            </p>
            <Button variant="outline" className="mt-6" asChild>
              <Link to="/about">
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">What We Do</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Our Programs</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProgramCard
              title="Education Support"
              description="Providing school fees, supplies, and tutoring to keep children in school."
              image={educationImg}
              link="/programs"
              delay={0}
            />
            <ProgramCard
              title="Health & Nutrition"
              description="Medical checkups, vaccinations, and nutritional support for growing children."
              image={healthImg}
              link="/programs"
              delay={0.1}
            />
            <ProgramCard
              title="Youth Mentorship"
              description="Guiding teenagers through life skills, career readiness, and leadership."
              image={mentorshipImg}
              link="/programs"
              delay={0.2}
            />
            <ProgramCard
              title="Community Development"
              description="Strengthening families and villages with sustainable development initiatives."
              image={communityImg}
              link="/programs"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Our Team</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Leadership & Staff</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Sarah Kemigisha", role: "Project Director" },
              { name: "Emanuel Ssebagala", role: "Program Coordinator" },
              { name: "Kitibwa Tina", role: "Community Liaison" },
              { name: "Grace Nambi", role: "Field Support" },
            ].map((person, i) => (
              <AnimatedSection key={person.name} delay={i * 0.08}>
                <div className="bg-card rounded-xl p-6 shadow-card text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{person.name}</h3>
                  <p className="text-accent text-sm font-medium">{person.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor a Child */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Change a Life</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Sponsor a Child
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Your monthly sponsorship provides a child with education, healthcare, and hope for the future.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <SponsorCard name="David Mukisa" age={8} image={child1} story="David dreams of becoming a doctor. He loves science and helping his classmates." funded={65} delay={0} />
            <SponsorCard name="Grace Nambi" age={10} image={child2} story="Grace is top of her class and aspires to be a teacher in her community." funded={40} delay={0.1} />
            <SponsorCard name="Joseph Kiiza" age={7} image={child3} story="Joseph is passionate about learning and loves reading stories about adventure." funded={20} delay={0.2} />
          </div>

          <AnimatedSection className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/sponsor">
                View All Children <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Transparency */}
      <TransparencySection />

      {/* Testimonial */}
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-3xl text-center">
          <AnimatedSection>
            <blockquote className="font-display text-2xl md:text-3xl font-medium text-foreground italic leading-relaxed">
              "Before my sponsor, I couldn't afford school fees. Now I'm in my final year and I want to become a nurse to help my community."
            </blockquote>
            <p className="mt-6 text-accent font-semibold">— Grace, age 17</p>
            <p className="text-muted-foreground text-sm">Sponsored since 2019</p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
              Join Us in Making a Difference
            </h2>
            <p className="text-primary-foreground/80 mt-4 max-w-xl mx-auto text-lg">
              Whether you donate, sponsor a child, or volunteer your time — every action creates a ripple of change.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button variant="hero" size="lg" asChild>
                <Link to="/donate">
                  <Heart className="w-5 h-5" />
                  Donate Today
                </Link>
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

export default Index;
