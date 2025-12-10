import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { 
  Search, 
  Plus, 
  Tag, 
  Clock, 
  Sparkles, 
  Filter,
  Grid3X3,
  List,
  MoreHorizontal,
  Star,
  Copy,
  Edit3,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const mockPrompts = [
  {
    id: 1,
    title: "Product Description Generator",
    description: "Creates compelling product descriptions for e-commerce listings",
    tags: ["E-commerce", "GPT-4"],
    lastEdited: "2 hours ago",
    score: 94,
    starred: true,
    versions: 12,
  },
  {
    id: 2,
    title: "Code Review Assistant",
    description: "Analyzes code for potential bugs and suggests improvements",
    tags: ["Development", "Claude"],
    lastEdited: "5 hours ago",
    score: 89,
    starred: true,
    versions: 8,
  },
  {
    id: 3,
    title: "Email Campaign Writer",
    description: "Generates engaging email copy for marketing campaigns",
    tags: ["Marketing", "GPT-4"],
    lastEdited: "1 day ago",
    score: 92,
    starred: false,
    versions: 15,
  },
  {
    id: 4,
    title: "Customer Support Bot",
    description: "Handles common support queries with empathy and accuracy",
    tags: ["Support", "Claude"],
    lastEdited: "2 days ago",
    score: 87,
    starred: false,
    versions: 6,
  },
  {
    id: 5,
    title: "Blog Post Outline Generator",
    description: "Creates structured outlines for SEO-optimized blog posts",
    tags: ["Content", "GPT-4"],
    lastEdited: "3 days ago",
    score: 91,
    starred: true,
    versions: 4,
  },
];

const sidebarItems = [
  { name: "All Prompts", count: 24 },
  { name: "Favorites", count: 8 },
  { name: "Recent", count: 12 },
  { name: "Shared with me", count: 5 },
];

const Dashboard = () => {
  const [selectedPrompt, setSelectedPrompt] = useState(mockPrompts[0]);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [activeTab, setActiveTab] = useState("All Prompts");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dashboard Preview
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A glimpse into how PromptBoard helps you manage and organize your AI prompts.
            </p>
          </motion.div>

          {/* Dashboard Container */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl bg-card border border-border shadow-xl overflow-hidden"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-secondary/30">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border w-64">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search prompts..."
                    className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none flex-1"
                  />
                  <kbd className="px-1.5 py-0.5 rounded-lg bg-secondary border border-border text-[10px] font-mono text-muted-foreground">⌘K</kbd>
                </div>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-xl bg-secondary border border-border p-1">
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors",
                      viewMode === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors",
                      viewMode === "grid" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                </div>
                <Button variant="default" size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Prompt
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex min-h-[600px]">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col w-56 border-r border-border p-4 bg-secondary/20">
                <nav className="space-y-1">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => setActiveTab(item.name)}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors",
                        activeTab === item.name 
                          ? "bg-primary/10 text-primary font-medium" 
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )}
                    >
                      <span>{item.name}</span>
                      <span className="text-xs">{item.count}</span>
                    </button>
                  ))}
                </nav>

                <div className="mt-8 pt-4 border-t border-border">
                  <div className="text-xs text-muted-foreground mb-3 font-medium">Tags</div>
                  <div className="flex flex-wrap gap-2">
                    {["GPT-4", "Claude", "Marketing", "Development", "E-commerce"].map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-lg bg-card border border-border text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-primary/5 to-teal/5 border border-primary/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">Pro Plan</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      Unlock AI optimization and advanced analytics.
                    </p>
                    <Button variant="outline" size="sm" className="w-full text-xs">
                      Upgrade
                    </Button>
                  </div>
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{activeTab}</h3>
                    <p className="text-sm text-muted-foreground">24 prompts</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {mockPrompts.map((prompt, index) => (
                    <motion.div
                      key={prompt.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      onClick={() => setSelectedPrompt(prompt)}
                      className={cn(
                        "group flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200",
                        selectedPrompt.id === prompt.id
                          ? "bg-primary/5 border-primary/30 shadow-sm"
                          : "bg-card border-border hover:border-primary/20 hover:shadow-sm"
                      )}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {prompt.starred && <Star className="w-4 h-4 text-amber fill-amber" />}
                          <h4 className="font-medium text-foreground truncate">{prompt.title}</h4>
                        </div>
                        <p className="text-sm text-muted-foreground truncate mb-2">{prompt.description}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Tag className="w-3 h-3" />
                            {prompt.tags.join(", ")}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {prompt.lastEdited}
                          </span>
                          <span>v{prompt.versions}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal/10 text-teal text-xs font-semibold">
                          <Sparkles className="w-3 h-3" />
                          {prompt.score}
                        </div>
                        <button className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary opacity-0 group-hover:opacity-100 transition-all">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right panel - Editor */}
              <div className="hidden lg:flex flex-col w-80 border-l border-border bg-secondary/20">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-foreground truncate">{selectedPrompt.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="default" size="sm" className="gap-1.5 text-xs">
                      <Play className="w-3 h-3" />
                      Test
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto">
                  <div className="mb-4">
                    <div className="text-xs text-muted-foreground mb-2 font-medium">Prompt Content</div>
                    <div className="rounded-xl bg-card border border-border p-3">
                      <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap leading-relaxed">
{`system: You are a professional copywriter specializing in e-commerce product descriptions.

user: Create a compelling product description for: {{product_name}}

Requirements:
- Highlight key features
- Include benefits
- Use persuasive language
- Keep it under 150 words`}
                      </pre>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-xs text-muted-foreground mb-2 font-medium">Version History</div>
                    <div className="space-y-2">
                      {[`v${selectedPrompt.versions} - Current`, `v${selectedPrompt.versions - 1}`, `v${selectedPrompt.versions - 2}`].map((version, i) => (
                        <div
                          key={version}
                          className={cn(
                            "px-3 py-2 rounded-xl text-xs flex items-center justify-between",
                            i === 0 ? "bg-primary/10 text-primary border border-primary/20 font-medium" : "text-muted-foreground hover:bg-secondary cursor-pointer"
                          )}
                        >
                          <span>{version}</span>
                          {i === 0 && <span className="text-[10px]">2h ago</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground mb-2 font-medium">Performance</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-3 rounded-xl bg-card border border-border">
                        <div className="text-lg font-bold text-foreground">{selectedPrompt.score}</div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                      <div className="p-3 rounded-xl bg-card border border-border">
                        <div className="text-lg font-bold text-foreground">2.4k</div>
                        <div className="text-xs text-muted-foreground">Uses</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
