import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, ArrowRight, Quote } from "lucide-react";
import { motion } from "framer-motion";  
import kcdcLogo from "@/assets/kcdc-logo.png";  
import AnimatedSection from "@/components/AnimatedSection";
import ImpactCounter from "@/components/ImpactCounter";
import ProgramCard from "@/components/ProgramCard";
import SponsorCard from "@/components/SponsorCard";
import TransparencySection from "@/components/TransparencySection";

const heroImage = "https://images.pexels.com/photos/6572781/pexels-photo-6572781.jpeg?auto=compress&cs=tinysrgb&w=1400&h=900&fit=crop";
const educationImg = "https://images.pexels.com/photos/4483669/pexels-photo-4483669.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop";
const healthImg = "https://images.pexels.com/photos/2406271/pexels-photo-2406271.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop";
const mentorshipImg = "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop";
const communityImg = "https://media.istockphoto.com/id/1695109751/photo/consulting-tablet-or-business-woman-with-tech-working-for-planning-networking-or.jpg?b=1&s=612x612&w=0&k=20&c=aiE68zAYsAyvDWBNNX7yFTFokZzWJBv9XdTGme37Zf4=&w=600&h=400&fit=crop";
const child1 = "https://images.pexels.com/photos/3867469/pexels-photo-3867469.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";
const child2 = "https://images.pexels.com/photos/936120/pexels-photo-936120.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";
const child3 = "https://images.pexels.com/photos/6162229/pexels-photo-6162229.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";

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
              Since 2008, we've been empowering vulnerable children in Kyanamugera Village through education, healthcare, vocational skilling, and mentorship — transforming lives from early childhood to young adulthood.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Button variant="hero" size="lg" asChild>
                <Link to="/donate">
                  <img src={kcdcLogo} alt="KCDC" className="w-5 h-5 object-contain" />\n                  Donate Now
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
            <ImpactCounter end={500} label="Children Supported" icon={<img src={kcdcLogo} alt="KCDC" className="w-6 h-6 object-contain" />} />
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
              Located in Kyanamugera Village, Kassanda District, Uganda, we believe that every child — regardless of their circumstances — has the potential to achieve greatness. Since 2008, we've walked alongside children and their families on the journey from vulnerability to self-sufficiency through education, healthcare, vocational skilling, and mentorship.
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
              description="Providing school fees, supplies, and tutoring to keep children in school and excelling."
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
              title="Skilling Centre"
              description="Vocational training in tailoring, carpentry, and other trades for self-reliance."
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
            <SponsorCard name="Ivan Lwanyaga" age={23} image="/images/ivan.jpeg" story="Ivan is pursuing a Bachelor's degree in Computer Science and aspires to become an engineer." funded={90} delay={0.2} />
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

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <AnimatedSection className="text-center mb-10">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Testimonials</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Voices of Impact</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <AnimatedSection>
              <div className="bg-card rounded-xl p-6 shadow-card h-full flex flex-col">
                <Quote className="w-6 h-6 text-accent/30 mb-2" />
                <blockquote className="text-foreground italic text-sm leading-relaxed flex-1">
                  "KCDC gave my son a future I never thought possible. He now has an education, and I can see his confidence growing every day."
                </blockquote>
                <p className="mt-4 text-accent font-semibold text-sm">— Parent, Kyanamugera Village</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="bg-card rounded-xl p-6 shadow-card h-full flex flex-col">
                <Quote className="w-6 h-6 text-accent/30 mb-2" />
                <blockquote className="text-foreground italic text-sm leading-relaxed flex-1">
                  "I was sponsored by KCDC from primary school. Today I completed my education and I'm giving back to my community. KCDC changed my life."
                </blockquote>
                <p className="mt-4 text-accent font-semibold text-sm">— Lwanyaga Ivan, KCDC Alumni</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="bg-card rounded-xl p-6 shadow-card h-full flex flex-col">
                <Quote className="w-6 h-6 text-accent/30 mb-2" />
                <blockquote className="text-foreground italic text-sm leading-relaxed flex-1">
                  "Without KCDC's support, I wouldn't have finished school. They believed in me when no one else did. I encourage everyone to support this project."
                </blockquote>
                <p className="mt-4 text-accent font-semibold text-sm">— Ssenjobe Benjamin, KCDC Alumni</p>
              </div>
            </AnimatedSection>
          </div>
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
                  <img src={kcdcLogo} alt="KCDC" className="w-5 h-5 object-contain" />\n                  Donate Today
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
