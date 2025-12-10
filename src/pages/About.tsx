import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import { Target, Zap, Users, Shield } from "lucide-react";
import Usama from "../assets/Usama.jpeg";
import Adil from "../assets/Adil.png";
import Ahmad from "../assets/Ahmad.jpeg"
import Usama2 from "../assets/Usama2.jpeg"

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We're on a mission to make AI prompt engineering accessible and efficient for everyone.",
    color: "primary",
  },
  {
    icon: Zap,
    title: "Innovation First",
    description: "Constantly pushing the boundaries of what's possible in prompt management and optimization.",
    color: "amber",
  },
  {
    icon: Users,
    title: "User-Centric",
    description: "Every feature we build starts with understanding and solving real user problems.",
    color: "teal",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Your prompts are your intellectual property. We treat them with the utmost care and security.",
    color: "coral",
  },
];

const colorClasses: Record<string, { bg: string; text: string }> = {
  primary: { bg: "bg-primary/10", text: "text-primary" },
  teal: { bg: "bg-teal/10", text: "text-teal" },
  coral: { bg: "bg-coral/10", text: "text-coral" },
  amber: { bg: "bg-amber/10", text: "text-amber" },
};

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "1M+", label: "Prompts Managed" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Support" },
];

const team = [
  { name: "Usama Bin Masood", role: "CEO & Founder", image: Usama },
  { name: "Adil Mushtaq", role: "CTO & Co-founder", image: Adil },
  { name: "Ahmad Hassan", role: "Head of Product", image: Ahmad },
  { name: "Masood Akhtar", role: "Head of Design", image: Usama2 },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                About Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Building the future of
                <br />
                <span className="text-gradient">prompt engineering</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                We're a team of developers, designers, and AI enthusiasts dedicated to making 
                prompt management effortless. Our goal is to help teams unlock the full potential 
                of their AI workflows.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 border-y border-border bg-secondary/30">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Our Mission
                </h2>
                <p className="text-muted-foreground mb-4">
                  AI is transforming how we work, create, and communicate. But as AI models become 
                  more powerful, managing prompts becomes increasingly complex. We believe there's 
                  a better way.
                </p>
                <p className="text-muted-foreground mb-4">
                  PromptBoard was born from our own frustration with scattered prompts, lost 
                  versions, and endless copy-pasting. We built the tool we wished existed—a 
                  central hub for all your AI prompts, designed with collaboration and 
                  optimization in mind.
                </p>
                <p className="text-muted-foreground">
                  Today, we're proud to serve thousands of developers, designers, and AI teams 
                  who trust PromptBoard to power their AI workflows.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {values.map((value) => (
                  <div
                    key={value.title}
                    className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                  >
                    <div className={`w-10 h-10 rounded-xl ${colorClasses[value.color].bg} flex items-center justify-center mb-4`}>
                      <value.icon className={`w-5 h-5 ${colorClasses[value.color].text}`} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Meet the Team
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                A passionate group of builders creating the future of prompt management.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative w-24 h-24 mx-auto mb-4 rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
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

export default About;
