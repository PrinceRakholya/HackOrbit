import { motion } from 'motion/react';

export default function Prizes() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-display uppercase mb-6"
      >
        The <span className="text-[#CCFF00]">Loot</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-mono text-lg md:text-xl text-[#a0a0a0] max-w-3xl mb-16"
      >
        We believe open source contributions and hard work should be rewarded. Compete for a share of our ₹25,000+ total prize pool, plus exclusive perks from our partners.
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end mb-20">
        {/* 2nd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="p-8 border-4 border-[#333] bg-[#0a0a0a] order-2 lg:order-1 hover:border-[#CCFF00] transition-colors"
        >
          <h3 className="text-3xl font-display uppercase mb-2 text-[#a0a0a0]">Runner Up</h3>
          <div className="text-5xl md:text-6xl font-display text-[#F4F4F0] mb-6">₹7,000</div>
          <ul className="font-mono text-sm text-[#a0a0a0] space-y-2">
            <li className="flex items-start"><span className="text-[#CCFF00] mr-2">›</span> ₹7,000 Cash Prize</li>
            <li className="flex items-start"><span className="text-[#CCFF00] mr-2">›</span> 1 Year Pro Subscription to Partner Tools</li>
            <li className="flex items-start"><span className="text-[#CCFF00] mr-2">›</span> Exclusive HackOrbit Mechanical Keyboard</li>
            <li className="flex items-start"><span className="text-[#CCFF00] mr-2">›</span> Fast-tracked interviews with sponsors</li>
          </ul>
        </motion.div>

        {/* 1st Place */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="p-10 border-4 border-[#CCFF00] bg-[#CCFF00] text-[#050505] order-1 lg:order-2 transform lg:-translate-y-8 shadow-[10px_10px_0px_#F4F4F0]"
        >
          <h3 className="text-4xl font-display uppercase mb-2">Grand Champion</h3>
          <div className="text-6xl md:text-7xl font-display mb-6">₹15,000</div>
          <ul className="font-mono text-sm font-bold space-y-2">
            <li className="flex items-start"><span className="text-[#050505] mr-2">›</span> ₹15,000 Cash Prize</li>
            <li className="flex items-start"><span className="text-[#050505] mr-2">›</span> Guaranteed Meeting with Top Tier VCs</li>
            <li className="flex items-start"><span className="text-[#050505] mr-2">›</span> Lifetime Pro Subscription to Partner Tools</li>
            <li className="flex items-start"><span className="text-[#050505] mr-2">›</span> Custom HackOrbit Champion Jacket</li>
            <li className="flex items-start"><span className="text-[#050505] mr-2">›</span> Featured article on major tech blogs</li>
          </ul>
        </motion.div>

        {/* 3rd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-8 border-4 border-[#333] bg-[#0a0a0a] order-3 hover:border-[#CCFF00] transition-colors"
        >
          <h3 className="text-3xl font-display uppercase mb-2 text-[#a0a0a0]">Third Place</h3>
          <div className="text-5xl md:text-6xl font-display text-[#F4F4F0] mb-6">₹3,000</div>
          <ul className="font-mono text-sm text-[#a0a0a0] space-y-2">
            <li className="flex items-start"><span className="text-[#CCFF00] mr-2">›</span> ₹3,000 Cash Prize</li>
            <li className="flex items-start"><span className="text-[#CCFF00] mr-2">›</span> 6 Months Pro Subscription to Partner Tools</li>
            <li className="flex items-start"><span className="text-[#CCFF00] mr-2">›</span> HackOrbit Swag Box</li>
          </ul>
        </motion.div>
      </div>

      <div className="mt-20 border-t-4 border-[#333] pt-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-4xl font-display uppercase mb-8 text-center"
        >
          Theme <span className="text-[#CCFF00]">Specific Prizes</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Best AI Implementation", prize: "₹2,000 + API Credits" },
            { title: "Best Web3 Project", prize: "₹2,000 + Token Grants" },
            { title: "Best Tech for Good", prize: "₹2,000 + NGO Partnership" },
            { title: "Best Open Canvas", prize: "₹2,000 + Hardware Kit" }
          ].map((track, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 border-2 border-[#333] flex justify-between items-center hover:border-[#F4F4F0] transition-colors"
            >
              <span className="font-mono text-lg text-[#F4F4F0]">{track.title}</span>
              <span className="font-display text-xl text-[#CCFF00]">{track.prize}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
