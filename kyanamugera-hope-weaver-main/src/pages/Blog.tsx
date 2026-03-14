import AnimatedSection from "@/components/AnimatedSection";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    title: "New Classroom Opens for 50 Students",
    excerpt: "Thanks to generous donors, we've completed construction of a new classroom that will serve 50 additional students in our education program.",
    date: "March 10, 2026",
    category: "Project Update",
  },
  {
    title: "Annual Health Screening Reaches Record Numbers",
    excerpt: "Our annual health screening provided free medical checkups to over 400 children across 8 villages in Kassanda District.",
    date: "February 22, 2026",
    category: "Health",
  },
  {
    title: "Youth Mentorship Graduates Start Businesses",
    excerpt: "Three graduates from our youth mentorship program have launched successful small businesses in their communities.",
    date: "January 15, 2026",
    category: "Success Story",
  },
  {
    title: "Clean Water Project Completed in Kyanamugera",
    excerpt: "The new borehole well is now serving over 200 families with clean, safe drinking water for the first time.",
    date: "December 5, 2025",
    category: "Community",
  },
  {
    title: "End-of-Year Celebration and Awards",
    excerpt: "Our annual celebration recognized outstanding students, dedicated volunteers, and generous partners who made 2025 a record year.",
    date: "November 28, 2025",
    category: "Events",
  },
  {
    title: "Partnership with Local Hospital Expands Services",
    excerpt: "A new partnership with Kassanda District Hospital brings specialist care to children in our health program.",
    date: "October 12, 2025",
    category: "Health",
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
              Since 2008, we've shared updates from the field as we support over 500 children and their families in Kyanamugera Village and beyond.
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
