import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PricingSection } from "@/components/sections/PricingSection";
import { CTASection } from "@/components/sections/CTASection";
import { motion } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";

const comparisonFeatures = [
  { feature: "Prompts", free: "50", pro: "Unlimited", team: "Unlimited" },
  { feature: "Team members", free: "1", pro: "1", team: "Unlimited" },
  { feature: "Version history", free: "7 days", pro: "Unlimited", team: "Unlimited" },
  { feature: "AI optimization", free: false, pro: true, team: true },
  { feature: "Analytics", free: "Basic", pro: "Advanced", team: "Advanced" },
  { feature: "API access", free: false, pro: true, team: true },
  { feature: "SSO/SAML", free: false, pro: false, team: true },
  { feature: "Priority support", free: false, pro: true, team: true },
  { feature: "Custom integrations", free: false, pro: false, team: true },
];

const faqs = [
  {
    question: "Can I switch plans at any time?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate the billing.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal. For Team plans, we also offer invoice billing.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! All paid plans come with a 14-day free trial. No credit card required to start.",
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "Your data is retained for 30 days after cancellation. You can export all your prompts at any time.",
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        <PricingSection />

        {/* Comparison Table */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Compare Plans
              </h2>
              <p className="text-muted-foreground">
                Detailed feature comparison across all plans
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto overflow-x-auto"
            >
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Feature</th>
                    <th className="text-center py-4 px-4 text-sm font-medium text-foreground">Free</th>
                    <th className="text-center py-4 px-4 text-sm font-medium text-primary">Pro</th>
                    <th className="text-center py-4 px-4 text-sm font-medium text-foreground">Team</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row) => (
                    <tr key={row.feature} className="border-b border-border/50">
                      <td className="py-4 px-4 text-sm text-foreground">{row.feature}</td>
                      <td className="py-4 px-4 text-center text-sm text-muted-foreground">
                        {typeof row.free === "boolean" ? (
                          row.free ? <Check className="w-4 h-4 text-teal mx-auto" /> : <span className="text-muted-foreground/50">—</span>
                        ) : row.free}
                      </td>
                      <td className="py-4 px-4 text-center text-sm text-foreground bg-primary/5">
                        {typeof row.pro === "boolean" ? (
                          row.pro ? <Check className="w-4 h-4 text-teal mx-auto" /> : <span className="text-muted-foreground/50">—</span>
                        ) : row.pro}
                      </td>
                      <td className="py-4 px-4 text-center text-sm text-muted-foreground">
                        {typeof row.team === "boolean" ? (
                          row.team ? <Check className="w-4 h-4 text-teal mx-auto" /> : <span className="text-muted-foreground/50">—</span>
                        ) : row.team}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Everything you need to know about pricing
              </p>
            </motion.div>

            <div className="max-w-2xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-foreground mb-2">{faq.question}</h3>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
