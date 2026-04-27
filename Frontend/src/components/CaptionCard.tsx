import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Hash, MessageSquare, Sparkles } from "lucide-react";

interface CaptionCardProps {
  caption: string;
  index: number;
  type: "descriptive" | "creative" | "hashtags";
}

const typeConfig = {
  descriptive: { icon: MessageSquare, label: "Descriptive", color: "text-primary" },
  creative: { icon: Sparkles, label: "Creative", color: "text-secondary" },
  hashtags: { icon: Hash, label: "Hashtags", color: "text-accent" },
};

const CaptionCard = ({ caption, index, type }: CaptionCardProps) => {
  const [copied, setCopied] = useState(false);
  const config = typeConfig[type];
  const Icon = config.icon;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.15 }}
      className="glass rounded-xl p-5 hover:glow-primary transition-all duration-300 group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <div className={`mt-0.5 ${config.color}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div className="space-y-1 flex-1">
            <span className={`text-xs font-display font-semibold uppercase tracking-wider ${config.color}`}>
              {config.label}
            </span>
            <p className="text-sm text-foreground/90 leading-relaxed">{caption}</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="shrink-0 p-2 rounded-lg hover:bg-muted/80 transition-colors duration-200"
        >
          {copied ? (
            <Check className="w-4 h-4 text-primary" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default CaptionCard;
