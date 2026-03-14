import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      // Send via mailto link approach — opens user's email client as fallback
      // For direct delivery, we use a mailto-based form action
      const mailtoLink = `mailto:canamugera@yahoo.com?subject=${encodeURIComponent(
        `[KCDC Website] ${form.subject}`
      )}&body=${encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
      )}`;
      
      window.open(mailtoLink, '_blank');
      toast.success("Your email client has been opened. Please send the message to reach us!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please email us directly at canamugera@yahoo.com");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Get in Touch</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              Contact Us
            </h1>
            <p className="text-primary-foreground/80 mt-4 max-w-xl mx-auto text-lg">
              We'd love to hear from you. Reach out for questions, partnerships, sponsorship, or volunteering.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Info */}
            <AnimatedSection>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">Reach Out</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Address</h3>
                    <p className="text-muted-foreground text-sm">Kyanamugera Village, Kassanda District, Uganda</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Email</h3>
                    <p className="text-muted-foreground text-sm">
                      <a href="mailto:canamugera@yahoo.com" className="hover:text-primary transition-colors">
                        canamugera@yahoo.com
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Phone</h3>
                    <p className="text-muted-foreground text-sm">
                      <a href="tel:+256779224137" className="hover:text-primary transition-colors">+256 779 224 137</a>
                    </p>
                    <p className="text-muted-foreground text-sm">
                      <a href="tel:+256782537318" className="hover:text-primary transition-colors">+256 782 537 318</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden shadow-card aspect-video">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127672.49613837!2d32.0!3d0.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMzAnMDAuMCJOIDMywrAwMCcwMC4wIkU!5e0!3m2!1sen!2sug!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kyanamugera Village Location"
                />
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection delay={0.15}>
              <div className="bg-card rounded-xl p-6 md:p-8 shadow-card">
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">Send a Message</h2>
                <p className="text-muted-foreground text-sm mb-6">Your message will be sent directly to our team at canamugera@yahoo.com</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Subject</label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      placeholder="Tell us more..."
                    />
                  </div>
                  <Button variant="cta" size="lg" className="w-full" type="submit" disabled={sending}>
                    <Send className="w-4 h-4" />
                    {sending ? "Opening..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
