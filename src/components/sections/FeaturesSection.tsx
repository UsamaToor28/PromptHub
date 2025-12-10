import { motion } from "framer-motion";
import { 
  Library, 
  GitBranch, 
  Play, 
  Users, 
  BarChart3, 
  Sparkles,
  ArrowRight
} from "lucide-react";

const features = [
  {
    icon: Library,
    title: "Prompt Library",
    description: "Save, organize, and categorize all your prompts in one central repository. Full-text search and smart tagging included.",
    color: "primary",
  },
  {
    icon: GitBranch,
    title: "Prompt Versioning",
    description: "Track every improvement and compare revisions side-by-side. Never lose a working prompt again.",
    color: "teal",
  },
  {
    icon: Play,
    title: "Testing Playground",
    description: "Test prompts instantly with real-time feedback. Compare outputs across different models and parameters.",
    color: "coral",
  },
  {
    icon: Users,
    title: "Team Workspaces",
    description: "Collaborate with your team in shared workspaces. Comment, suggest edits, and approve changes.",
    color: "amber",
  },
  {
    icon: BarChart3,
    title: "Usage Analytics",
    description: "Gain insights into prompt performance with detailed analytics. Track usage, costs, and effectiveness.",
    color: "indigo",
  },
  {
    icon: Sparkles,
    title: "AI Optimization",
    description: "Let AI suggest improvements to your prompts. Automatic scoring and optimization recommendations.",
    color: "teal",
  },
];

const colorClasses: Record<string, { bg: string; text: string }> = {
  primary: { bg: "bg-primary/10", text: "text-primary" },
  teal: { bg: "bg-teal/10", text: "text-teal" },
  coral: { bg: "bg-coral/10", text: "text-coral" },
  amber: { bg: "bg-amber/10", text: "text-amber" },
  indigo: { bg: "bg-indigo/10", text: "text-indigo" },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything you need to
            <br />
            <span className="text-gradient">master your prompts</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A complete toolkit for prompt engineering. From creation to optimization, 
            we've got you covered.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl ${colorClasses[feature.color].bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${colorClasses[feature.color].text}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
