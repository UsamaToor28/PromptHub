import { motion } from "framer-motion";
import { Search, Plus, Tag, Clock, Sparkles, ChevronRight } from "lucide-react";

const mockPrompts = [
  {
    title: "Product Description Generator",
    tags: ["E-commerce", "GPT-4"],
    lastEdited: "2 hours ago",
    score: 94,
  },
  {
    title: "Code Review Assistant",
    tags: ["Development", "Claude"],
    lastEdited: "5 hours ago",
    score: 89,
  },
  {
    title: "Email Campaign Writer",
    tags: ["Marketing", "GPT-4"],
    lastEdited: "1 day ago",
    score: 92,
  },
];

export function DashboardMockup() {
  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Glow effect */}
      <div className="absolute -inset-4 bg-gradient-radial from-primary/10 via-transparent to-transparent blur-2xl opacity-60" />
      
      {/* Main container */}
      <motion.div
        className="relative rounded-2xl bg-card border border-border shadow-xl overflow-hidden"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.4 }}
      >
        {/* Top bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/30">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-coral" />
            <div className="w-3 h-3 rounded-full bg-amber" />
            <div className="w-3 h-3 rounded-full bg-teal" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-secondary border border-border text-xs text-muted-foreground">
              <Search className="w-3 h-3" />
              <span>Search prompts...</span>
              <kbd className="px-1.5 py-0.5 rounded bg-card border border-border text-[10px] font-mono ml-4">⌘K</kbd>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex min-h-[400px] md:min-h-[480px]">
          {/* Sidebar */}
          <div className="hidden md:flex flex-col w-56 border-r border-border p-4 bg-secondary/20">
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-primary to-indigo-light text-primary-foreground text-sm font-medium mb-6 shadow-md shadow-primary/20">
              <Plus className="w-4 h-4" />
              New Prompt
            </button>
            
            <nav className="space-y-1">
              {["All Prompts", "Favorites", "Recent", "Shared"].map((item, i) => (
                <button
                  key={item}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    i === 0 ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-border">
              <div className="text-xs text-muted-foreground mb-2 font-medium">Tags</div>
              <div className="flex flex-wrap gap-2">
                {["GPT-4", "Claude", "Marketing"].map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded-lg bg-secondary border border-border text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 p-4 md:p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">All Prompts</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>12 prompts</span>
              </div>
            </div>

            <div className="space-y-3">
              {mockPrompts.map((prompt, index) => (
                <motion.div
                  key={prompt.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground truncate">{prompt.title}</h4>
                      <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {prompt.tags.join(", ")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {prompt.lastEdited}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal/10 text-teal text-xs font-semibold">
                    <Sparkles className="w-3 h-3" />
                    {prompt.score}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right panel - Editor preview */}
          <div className="hidden lg:block w-72 border-l border-border p-4 bg-secondary/20">
            <div className="text-xs text-muted-foreground mb-3 font-medium">Prompt Editor</div>
            <div className="rounded-xl bg-card border border-border p-3 mb-4">
              <div className="text-xs font-mono text-muted-foreground leading-relaxed">
                <span className="text-primary">system:</span> You are a helpful assistant...
              </div>
            </div>
            <div className="text-xs text-muted-foreground mb-2 font-medium">Version History</div>
            <div className="space-y-2">
              {["v3.2 - Current", "v3.1", "v3.0"].map((version, i) => (
                <div
                  key={version}
                  className={`px-3 py-2 rounded-lg text-xs ${
                    i === 0 ? "bg-primary/10 text-primary border border-primary/20 font-medium" : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {version}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
