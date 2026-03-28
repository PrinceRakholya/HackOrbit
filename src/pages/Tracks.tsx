import { motion } from 'motion/react';

const tracks = [
  { 
    id: '01', 
    title: 'AI & Machine Learning', 
    desc: 'Train, fine-tune, and deploy intelligent models. LLMs, vision, agents.',
    details: [
      'Build autonomous AI agents',
      'Fine-tune open-source LLMs',
      'Create novel computer vision applications',
      'Develop AI-powered developer tools'
    ]
  },
  { 
    id: '02', 
    title: 'Web3 & Blockchain', 
    desc: 'Build the decentralized future. Smart contracts, dApps, zero-knowledge.',
    details: [
      'Develop decentralized finance (DeFi) protocols',
      'Create zero-knowledge proof applications',
      'Build cross-chain interoperability solutions',
      'Design novel tokenomics and DAOs'
    ]
  },
  { 
    id: '03', 
    title: 'FinTech', 
    desc: 'Disrupt the financial sector. Payments, trading, personal finance.',
    details: [
      'Build seamless cross-border payment solutions',
      'Create algorithmic trading bots',
      'Develop personal finance management tools',
      'Design micro-lending platforms'
    ]
  },
  { 
    id: '04', 
    title: 'Healthcare Tech', 
    desc: 'Innovate for better health outcomes. Telemedicine, diagnostics, wellness.',
    details: [
      'Create AI-assisted diagnostic tools',
      'Build secure patient data management systems',
      'Develop accessible telemedicine platforms',
      'Design mental health and wellness apps'
    ]
  },
  { 
    id: '05', 
    title: 'Sustainability', 
    desc: 'Climate tech and environmental solutions. Code that matters.',
    details: [
      'Build tools for carbon footprint tracking',
      'Create smart energy grid management systems',
      'Develop platforms for disaster response',
      'Design circular economy marketplaces'
    ]
  },
  { 
    id: '06', 
    title: 'Open Innovation', 
    desc: 'Games, dev tools, hardware. If you can build it, it belongs here.',
    details: [
      'Create immersive indie games',
      'Build productivity-boosting developer tools',
      'Hack together hardware and IoT devices',
      'Design experimental UI/UX concepts'
    ]
  },
];

export default function Tracks() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-display uppercase mb-6"
      >
        The <span className="text-[#CCFF00]">Themes</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-mono text-lg md:text-xl text-[#a0a0a0] max-w-3xl mb-16"
      >
        Choose your battlefield. We've designed six distinct themes to challenge your skills and spark your creativity. Whether you're a machine learning wizard or a hardware hacker, there's a place for you here.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tracks.map((track, i) => (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-8 border-4 border-[#333] hover:border-[#CCFF00] transition-colors group bg-[#0a0a0a] relative overflow-hidden flex flex-col"
          >
            <div className="absolute -right-4 -top-8 text-[#CCFF00] font-display text-[10rem] opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
              {track.id}
            </div>
            <h3 className="text-3xl font-display uppercase mb-4 relative z-10">{track.title}</h3>
            <p className="font-mono text-base text-[#a0a0a0] mb-6 relative z-10 flex-grow">{track.desc}</p>
            
            <div className="relative z-10 mt-auto">
              <h4 className="font-bold text-[#CCFF00] uppercase mb-3 text-xs tracking-wider">What you could build:</h4>
              <ul className="space-y-2">
                {track.details.map((detail, j) => (
                  <li key={j} className="font-mono text-xs text-[#F4F4F0] flex items-start">
                    <span className="text-[#CCFF00] mr-2">›</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
