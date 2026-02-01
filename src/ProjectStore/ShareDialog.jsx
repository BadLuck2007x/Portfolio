import { useState } from "react";
import { Copy, Check, X, Link as LinkIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ShareDialog({
  isOpen,
  onClose,
  url = typeof window !== "undefined"
    ? window.location.href
    : "https://example.com",
  title = "Share Link",
}) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    const textArea = document.createElement("textarea");
    textArea.value = url;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
    document.body.removeChild(textArea);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Animated Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Animated Compact Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 400 }}
            className="relative w-full max-w-[340px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-5">
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-500/20 rounded-lg">
                    <LinkIcon size={16} className="text-blue-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-white tracking-tight">
                    {title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 text-white/50 hover:text-white transition-colors hover:bg-white/10 rounded-md"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Input Area */}
              <div className="flex items-center bg-black/30 border border-white/10 rounded-xl p-1.5 ring-1 ring-white/5">
                <input
                  type="text"
                  value={url}
                  readOnly
                  className="bg-transparent border-none focus:ring-0 text-white/80 text-xs w-full px-2 outline-none truncate"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopy}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-xs transition-colors duration-300 ${
                    isCopied
                      ? "bg-emerald-500 text-white"
                      : "bg-white text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{isCopied ? "Done" : "Copy"}</span>
                </motion.button>
              </div>
            </div>

            {/* Subtle bottom highlight decor */}
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-30" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
