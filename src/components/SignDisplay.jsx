import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SignDisplay({ prediction }) {
  const { sign, confidence } = prediction;

  return (
    <div className="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center min-h-[200px] text-center border-accent/20">
      <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Detected Sign</span>
      
      <div className="relative h-24 flex items-center justify-center w-full">
        <AnimatePresence mode="wait">
          <motion.h2
            key={sign}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="text-4xl font-extrabold text-white tracking-tight"
          >
            {sign}
          </motion.h2>
        </AnimatePresence>
      </div>

      <div className="w-full mt-4">
        <div className="flex justify-between text-xs font-medium mb-2">
          <span className="text-slate-400">Confidence</span>
          <span className="text-accent">{Math.round(confidence * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent shadow-[0_0_10px_rgba(99,102,241,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${confidence * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
      </div>
    </div>
  );
}
