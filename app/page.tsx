import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

// Ready for direct deployment in Next.js (App Router)
export const metadata = {
  title: "Quantum NotePad",
  description: "A futuristic text pad for long prompts, ideas, and sharing.",
};

export default function FuturisticPad() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("futuristic-text");
    if (saved) setText(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("futuristic-text", text);
  }, [text]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-black via-[#0b0f27] to-[#1e1e2e] p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-white drop-shadow-xl tracking-wide mb-6"
      >
        Quantum NotePad
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl"
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your thoughts into the void..."
          className="w-full min-h-[350px] bg-white/5 backdrop-blur-xl border border-white/10 text-white p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xl text-lg"
        />

        <div className="flex items-center justify-between mt-4">
          <Button
            onClick={copyToClipboard}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-5 py-2 shadow-xl transition-all"
          >
            <Copy size={18} />
            {copied ? "Copied!" : "Copy Text"}
          </Button>

          <p className="text-white/70 text-sm">{text.length} characters</p>
        </div>
      </motion.div>
    </div>
  );
}
