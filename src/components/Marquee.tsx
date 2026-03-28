import { motion } from 'motion/react';

export default function Marquee({ text }: { text: string }) {
  return (
    <div className="relative w-full overflow-hidden bg-[#CCFF00] py-4 border-y-4 border-[#050505] flex items-center">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-[#050505] font-display text-4xl uppercase mx-4 whitespace-nowrap">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
