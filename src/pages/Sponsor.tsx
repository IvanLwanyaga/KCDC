import AnimatedSection from "@/components/AnimatedSection";
import SponsorCard from "@/components/SponsorCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, CheckCircle } from "lucide-react";

const davidImg = "https://images.pexels.com/photos/3867469/pexels-photo-3867469.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";
const graceImg = "https://images.pexels.com/photos/936120/pexels-photo-936120.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";
const josephImg = "https://images.pexels.com/photos/6162229/pexels-photo-6162229.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";
const estherImg = "https://images.pexels.com/photos/5497133/pexels-photo-5497133.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";
const samuelImg = "https://images.pexels.com/photos/2780017/pexels-photo-2780017.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";
const patienceImg = "https://images.pexels.com/photos/6863135/pexels-photo-6863135.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop";

const children = [
  { name: "David Mukisa", age: 8, image: davidImg, story: "David dreams of becoming a doctor. He loves science and helping his classmates with homework.", funded: 65 },
  { name: "Grace Nambi", age: 10, image: graceImg, story: "Grace is top of her class and aspires to be a teacher in her community.", funded: 40 },
  { name: "Priscila Kiiza", age: 7, image: josephImg, story: "Priscila is passionate about learning and loves reading stories about adventure.", funded: 20 },
  { name: "Esther Nalubega", age: 9, image: estherImg, story: "Esther loves drawing and dreams of becoming an artist. She's a natural leader among her peers.", funded: 55 },
  { name: "Fatuma Nakintu", age: 11, image: samuelImg, story: "Fatuma excels in mathematics and hopes to become an engineer one day.", funded: 30 },
  { name: "Patience Akello", age: 6, image: patienceImg, story: "Patience just started school and is already showing incredible curiosity and eagerness to learn.", funded: 10 },
  { name: "Ivan Lwanyaga", age: 23, image: "/images/ivan.jpeg", story: "Ivan is pursuing a Bachelor's degree in Computer Science and aspires to become an engineer.", funded: 90 },
];


const benefits = [
  "Education: School fees, uniforms, and supplies",
  "Healthcare: Regular medical checkups and treatment",
  "Nutrition: Daily meals and nutritional support",
  "Mentorship: Life skills and career guidance",
  "Updates: Regular progress reports and photos",
];

const Sponsor = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Child Sponsorship</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              Change a Child's Life Today
            </h1>
            <p className="text-primary-foreground/80 mt-4 max-w-2xl mx-auto text-lg">
              For just $35/month, you can provide a child with education, healthcare, nutrition, and mentorship — everything they need to thrive.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-3xl">
          <AnimatedSection className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground">What Your Sponsorship Provides</h2>
          </AnimatedSection>
          <AnimatedSection>
            <div className="bg-card rounded-xl p-8 shadow-card">
              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 rounded-lg bg-accent/10 text-center">
                <span className="font-display text-3xl font-bold text-accent">$35</span>
                <span className="text-muted-foreground text-sm ml-1">/ month</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Children Grid */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground">Children Waiting for a Sponsor</h2>
            <p className="text-muted-foreground mt-2">Each of these children is waiting for someone to believe in them.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {children.map((child, i) => (
              <SponsorCard key={child.name} {...child} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-primary-foreground">
              Can't Decide? Make a General Donation
            </h2>
            <p className="text-primary-foreground/80 mt-3 max-w-lg mx-auto">
              Your gift will go where it's needed most, supporting our most vulnerable children.
            </p>
            <Button variant="hero" size="lg" className="mt-6" asChild>
              <Link to="/donate"><Heart className="w-5 h-5" /> Donate Instead</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default Sponsor;
