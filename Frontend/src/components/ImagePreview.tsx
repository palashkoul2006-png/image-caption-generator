import { motion } from "framer-motion";
import { X } from "lucide-react";

interface ImagePreviewProps {
  src: string;
  onRemove: () => void;
}

const ImagePreview = ({ src, onRemove }: ImagePreviewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden glass glow-primary"
    >
      <img
        src={src}
        alt="Uploaded preview"
        className="w-full max-h-[400px] object-contain bg-background/50"
      />
      <button
        onClick={onRemove}
        className="absolute top-3 right-3 p-2 rounded-full glass-strong hover:bg-destructive/20 transition-colors"
      >
        <X className="w-4 h-4 text-foreground" />
      </button>

      {/* Reflection effect */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card/80 to-transparent pointer-events-none" />
    </motion.div>
  );
};

export default ImagePreview;
