import AnimatedSection from "@/components/AnimatedSection";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    title: "Skilling Centre Graduates First Cohort of Tailoring Students",
    excerpt: "15 young women and men have completed their tailoring course at our vocational skilling centre and are now equipped to earn a living through their craft.",
    date: "March 5, 2026",
    category: "Skilling Centre",
  },
  {
    title: "New Classroom Opens for 50 Students",
    excerpt: "Thanks to generous donors, we've completed construction of a new classroom that will serve 50 additional students in our education program.",
    date: "February 22, 2026",
    category: "Education",
  },
  {
    title: "Annual Health Screening Reaches Record Numbers",
    excerpt: "Our annual health screening provided free medical checkups to over 400 children across Kyanamugera and surrounding villages in Kassanda District.",
    date: "January 28, 2026",
    category: "Health",
  },
  {
    title: "Carpentry Workshop Launched at the Skilling Centre",
    excerpt: "Youth in our program can now train in carpentry alongside tailoring, expanding vocational opportunities for self-reliance.",
    date: "December 10, 2025",
    category: "Skilling Centre",
  },
  {
    title: "Sponsored Students Excel in National Exams",
    excerpt: "Several KCDC-sponsored students achieved top marks in their national examinations, proving that investment in education transforms lives.",
    date: "November 15, 2025",
    category: "Education",
  },
  {
    title: "Community Clean Water Project Completed",
    excerpt: "A new borehole well is now serving over 200 families in Kyanamugera Village with clean, safe drinking water for the first time.",
    date: "October 8, 2025",
    category: "Community",
  },
  {
    title: "Youth Mentorship Graduates Start Small Businesses",
    excerpt: "Three graduates from our youth mentorship and skilling program have launched successful small businesses in tailoring and carpentry.",
    date: "September 20, 2025",
    category: "Success Story",
  },
  {
    title: "Back-to-School Drive Supports 200+ Children",
    excerpt: "Our annual back-to-school drive provided uniforms, books, and school supplies to over 200 children heading into the new academic year.",
    date: "August 5, 2025",
    category: "Education",
  },
  {
    title: "End-of-Year Celebration and Awards",
    excerpt: "Our annual celebration recognized outstanding students, dedicated volunteers, and generous sponsors who made 2024 a record year for KCDC.",
    date: "July 12, 2025",
    category: "Events",
  },
];

const Blog = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">News & Stories</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              Stories of Impact
            </h1>
            <p className="text-primary-foreground/80 mt-4 max-w-xl mx-auto text-lg">
              Updates from the field — real stories of transformation, skilling, education, and community progress at KCDC.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <AnimatedSection key={post.title} delay={i * 0.06}>
                <article className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow h-full flex flex-col">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider">{post.category}</span>
                  <h3 className="font-display text-xl font-semibold text-foreground mt-2">{post.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" /> {post.date}
                    </span>
                    <Link to="#" className="flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors">
                      Read <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;
