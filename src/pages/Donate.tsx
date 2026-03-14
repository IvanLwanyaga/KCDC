import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Heart, Gift, Calendar, CreditCard } from "lucide-react";

const donationAmounts = [25, 50, 100, 250, 500];

const projects = [
  { id: "general", label: "Where Most Needed" },
  { id: "education", label: "Education Program" },
  { id: "health", label: "Health & Nutrition" },
  { id: "mentorship", label: "Youth Mentorship" },
  { id: "community", label: "Community Development" },
];

const Donate = () => {
  const [type, setType] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [project, setProject] = useState("general");

  const activeAmount = customAmount ? Number(customAmount) : amount;

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Make a Difference</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              Your Generosity Changes Lives
            </h1>
            <p className="text-primary-foreground/80 mt-4 max-w-xl mx-auto text-lg">
              Every dollar you give goes directly to supporting vulnerable children and communities.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Donation Form */}
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-2xl">
          <AnimatedSection>
            <div className="bg-card rounded-xl p-6 md:p-8 shadow-elevated">
              {/* Type toggle */}
              <div className="flex rounded-lg overflow-hidden border border-border mb-6">
                <button
                  onClick={() => setType("one-time")}
                  className={`flex-1 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                    type === "one-time" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Gift className="w-4 h-4" /> One-Time
                </button>
                <button
                  onClick={() => setType("monthly")}
                  className={`flex-1 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                    type === "monthly" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Calendar className="w-4 h-4" /> Monthly
                </button>
              </div>

              {/* Amount selection */}
              <label className="text-sm font-medium text-foreground mb-2 block">Select Amount (USD)</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-4">
                {donationAmounts.map((a) => (
                  <button
                    key={a}
                    onClick={() => { setAmount(a); setCustomAmount(""); }}
                    className={`py-3 rounded-lg text-sm font-semibold transition-colors border ${
                      amount === a && !customAmount
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:border-primary"
                    }`}
                  >
                    ${a}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Or enter custom amount"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring mb-6"
              />

              {/* Project selection */}
              <label className="text-sm font-medium text-foreground mb-2 block">Direct Your Gift</label>
              <div className="space-y-2 mb-6">
                {projects.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      project === p.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="project"
                      value={p.id}
                      checked={project === p.id}
                      onChange={() => setProject(p.id)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${project === p.id ? "border-primary" : "border-muted-foreground"}`}>
                      {project === p.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                    </div>
                    <span className="text-sm text-foreground">{p.label}</span>
                  </label>
                ))}
              </div>

              {/* Summary */}
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    {type === "monthly" ? "Monthly donation" : "One-time donation"}
                  </span>
                  <span className="font-display text-2xl font-bold text-foreground">
                    ${activeAmount || 0}
                    {type === "monthly" && <span className="text-sm font-normal text-muted-foreground">/mo</span>}
                  </span>
                </div>
              </div>

              <Button variant="cta" size="lg" className="w-full">
                <CreditCard className="w-5 h-5" />
                Complete Donation
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Secure payment processing. Your donation may be tax-deductible.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default Donate;
