import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, Camera, Wand2 } from "lucide-react";
import BackgroundEffects from "@/components/BackgroundEffects";
import ImageUploader from "@/components/ImageUploader";
import ImagePreview from "@/components/ImagePreview";
import CaptionCard from "@/components/CaptionCard";

interface CaptionResult {
  caption: string;
  type: "descriptive" | "creative" | "hashtags";
}
const features = [
  { icon: Zap, title: "Instant", desc: "Captions in seconds" },
  { icon: Camera, title: "Smart", desc: "Context-aware AI" },
  { icon: Wand2, title: "Creative", desc: "Multiple styles" },
];

const Index = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [captions, setCaptions] = useState<CaptionResult[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

// 1. Just load the image on the screen, don't talk to AI yet
  const handleImageSelect = useCallback((file: File, preview: string) => {
    setImagePreview(preview);
    setSelectedFile(file); // Hold the file in memory
    setCaptions([]);       // Clear any old captions
  }, []);

  // 2. Clear everything so the user can upload a new one without refreshing
  const handleRemoveImage = useCallback(() => {
    setImagePreview(null);
    setSelectedFile(null);
    setCaptions([]);
  }, []);

  // 3. NEW: The button that actually talks to the server
  const handleGenerate = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      // Use your specific IP address if you are testing on your phone!
      const response = await fetch("http://localhost:8000/caption", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Server error");
      const data = await response.json();

      setCaptions([
        {
          type: "descriptive",
          caption: data.caption,
        }
      ]);
    } catch (error) {
      console.error(error);
      alert("Failed to connect to AI.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <BackgroundEffects />

      <div className="relative z-10">
        {/* Header */}
        <header className="w-full py-6 px-6">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">CaptionAI</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xs text-muted-foreground glass px-3 py-1.5 rounded-full"
            >
              AI-Powered Captions
            </motion.div>
          </div>
        </header>

        {/* Hero */}
        <section className="px-6 pt-12 pb-8 md:pt-20 md:pb-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
                Generate{" "}
                <span className="gradient-text">Perfect Captions</span>
                <br />
                for Any Image
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto"
            >
              Upload your image and let AI craft engaging captions — descriptive, creative, and hashtag-ready.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex items-center justify-center gap-3 flex-wrap"
            >
              {features.map((f, i) => (
                <div key={f.title} className="glass px-4 py-2 rounded-full flex items-center gap-2 text-sm">
                  <f.icon className="w-3.5 h-3.5 text-primary" />
                  <span className="text-foreground/80 font-medium">{f.title}</span>
                  <span className="text-muted-foreground">{f.desc}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Upload + Results */}
        <section className="px-6 pb-20">
          <div className="max-w-4xl mx-auto space-y-8">
            <AnimatePresence mode="wait">
              {imagePreview ? (
                <div key="preview" className="space-y-6">
                  {/* Your ImagePreview already has an 'X' button that triggers onRemove! */}
                  <ImagePreview src={imagePreview} onRemove={handleRemoveImage} />
                  
                  {/* Show the Generate button ONLY if we haven't generated a caption yet */}
                  {captions.length === 0 && (
                    <div className="flex justify-center">
                      <button 
                        onClick={handleGenerate}
                        disabled={isProcessing}
                        className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium shadow-lg hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2"
                      >
                        {isProcessing ? (
                          "AI is thinking..."
                        ) : (
                          <>
                            <Sparkles className="w-5 h-5" /> Generate Caption
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <ImageUploader
                  key="uploader"
                  onImageSelect={handleImageSelect}
                  isProcessing={isProcessing}
                />
              )}
            </AnimatePresence>

            {/* Captions */}
            <AnimatePresence>
              {captions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <motion.h2
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-display font-semibold text-xl text-foreground flex items-center gap-2"
                  >
                    <Sparkles className="w-5 h-5 text-primary" />
                    Generated Captions
                  </motion.h2>

                  <div className="grid gap-3">
                    {captions.map((c, i) => (
                      <CaptionCard key={i} caption={c.caption} index={i} type={c.type} />
                    ))}
                  </div>

                  {/* --- NEW BUTTON HERE --- */}
                  <div className="flex justify-center pt-8">
                    <button 
                      onClick={handleRemoveImage}
                      className="px-6 py-2.5 rounded-full border border-border bg-background hover:bg-muted text-foreground text-sm font-medium transition-all shadow-sm flex items-center gap-2"
                    >
                      <Camera className="w-4 h-4" /> Upload Another Image
                    </button>
                  </div>
                  {/* ----------------------- */}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
