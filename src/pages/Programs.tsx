import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, ArrowRight, BookOpen, Stethoscope, Users, Building, Wrench } from "lucide-react";

const educationImg = "https://images.pexels.com/photos/6572781/pexels-photo-6572781.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop";
const healthImg = "https://images.pexels.com/photos/7025562/pexels-photo-7025562.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop";
const mentorshipImg = "https://images.pexels.com/photos/3764310/pexels-photo-3764310.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop";
const communityImg = "https://images.pexels.com/photos/4483669/pexels-photo-4483669.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop";

const programs = [
  {
    title: "Education Support Program",
    icon: <BookOpen className="w-6 h-6" />,
    image: educationImg,
    description: "We provide comprehensive educational support including school fees, uniforms, learning materials, and after-school tutoring to ensure every child stays in school and excels academically. From nursery through secondary school, KCDC walks with each child.",
    stats: [
      { value: "350+", label: "Students enrolled" },
      { value: "92%", label: "Pass rate" },
      { value: "15", label: "Partner schools" },
    ],
    stories: "Since 2008, our education program has helped hundreds of children access quality education. Students like Lwanyaga Ivan, Ssenjobe Benjamin, and Kizza Julius are living proof that sponsorship changes lives.",
  },
  {
    title: "Vocational Skilling Centre",
    icon: <Wrench className="w-6 h-6" />,
    image: mentorshipImg,
    description: "Our skilling centre equips youth with practical vocational skills including tailoring, carpentry, and other trades. Graduates leave with the ability to earn a sustainable income and contribute to their families and communities.",
    stats: [
      { value: "80+", label: "Youth trained" },
      { value: "3", label: "Trade courses" },
      { value: "90%", label: "Employment rate" },
    ],
    stories: "The skilling centre was established to address youth unemployment. Many graduates have started their own workshops and tailoring businesses, becoming self-reliant and inspiring others to join the program.",
  },
  {
    title: "Health & Nutrition Program",
    icon: <Stethoscope className="w-6 h-6" />,
    image: healthImg,
    description: "Regular medical checkups, vaccinations, nutritional assessments, and health education ensure our children grow strong and healthy. We partner with local health centres to provide accessible healthcare for all enrolled children.",
    stats: [
      { value: "500+", label: "Children served" },
      { value: "3", label: "Health partners" },
      { value: "100%", label: "Vaccination rate" },
    ],
    stories: "Through our partnership with local health facilities, we've achieved 100% vaccination rates and significantly reduced malnutrition among enrolled children.",
  },
  {
    title: "Youth Mentorship Program",
    icon: <Users className="w-6 h-6" />,
    image: mentorshipImg,
    description: "Our mentorship program guides teenagers through life skills training, career readiness workshops, and leadership development — preparing them for a successful transition into adulthood and self-sufficiency.",
    stats: [
      { value: "120+", label: "Youth mentored" },
      { value: "25", label: "Volunteer mentors" },
      { value: "85%", label: "Continue to higher education" },
    ],
    stories: "Our mentored youth have gone on to attend universities, start businesses, and become community leaders. Many return to mentor the next generation of KCDC children.",
  },
  {
    title: "Community Development",
    icon: <Building className="w-6 h-6" />,
    image: communityImg,
    description: "We strengthen families and communities through income-generation training, agricultural support, clean water projects, and infrastructure improvements that create lasting change across Kyanamugera and surrounding villages.",
    stats: [
      { value: "320", label: "Families reached" },
      { value: "8", label: "Villages served" },
      { value: "5", label: "Water projects" },
    ],
    stories: "Our community development initiatives have empowered families to achieve economic independence, creating sustainable environments for children to thrive.",
  },
];

const Programs = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Our Programs</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              Comprehensive Support for Every Child
            </h1>
            <p className="text-primary-foreground/80 mt-4 max-w-2xl mx-auto text-lg">
              From education to healthcare, vocational skilling to community development — our programs address every aspect of a child's growth and future.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Programs */}
      {programs.map((program, i) => (
        <section key={program.title} className={`section-padding ${i % 2 === 1 ? "bg-muted/30" : ""}`}>
          <div className="container-narrow mx-auto">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <AnimatedSection className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full rounded-xl shadow-card object-cover aspect-[4/3]"
                  loading="lazy"
                />
              </AnimatedSection>
              <AnimatedSection delay={0.15} className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-4">
                  {program.icon}
                </div>
                <h2 className="font-display text-3xl font-bold text-foreground">{program.title}</h2>
                <p className="text-muted-foreground mt-3 leading-relaxed">{program.description}</p>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed italic">{program.stories}</p>

                <div className="grid grid-cols-3 gap-4 mt-6">
                  {program.stats.map((stat) => (
                    <div key={stat.label} className="text-center bg-card rounded-lg p-3 shadow-card">
                      <div className="font-display text-xl font-bold text-primary">{stat.value}</div>
                      <div className="text-muted-foreground text-xs mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-primary-foreground">
              Help Us Reach More Children
            </h2>
            <p className="text-primary-foreground/80 mt-3 max-w-lg mx-auto">
              Your support funds these programs directly. 95% of every donation goes to our programs.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Button variant="hero" size="lg" asChild>
<Link to="/donate"><Heart className="w-5 h-5" /> Support Our Programs</Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/contact">Partner With Us <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default Programs;
