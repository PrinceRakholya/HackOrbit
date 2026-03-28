import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'Who can participate?', a: 'Anyone! Whether you are a student, a professional, or just someone who loves to build, you are welcome to join. You must be at least 18 years old to receive cash prizes.' },
  { q: 'Do I need a team?', a: 'You can hack solo or in a team of up to 4 members. If you don\'t have a team, don\'t worry! We will have team-building sessions before the hacking begins on our Discord server.' },
  { q: 'How much does it cost?', a: 'Zero. HackOrbit is completely free for all participants. We provide the platform, the mentors, and the prizes. You just bring your creativity and energy.' },
  { q: 'What if I don\'t know how to code?', a: 'Hackathons are for everyone! If you are a designer, a product manager, or just have great ideas, you can still contribute significantly to a team. We also have beginner-friendly workshops to get you started.' },
  { q: 'What are the judging criteria?', a: 'Projects will be judged on Technical Complexity, Originality, Practical Utility, and Polish/Design. The exact rubric will be shared during the opening ceremony.' },
  { q: 'Can I work on a past project?', a: 'No. All code must be written during the 48-hour hacking period. You can use open-source libraries and APIs, but the core logic must be new.' },
  { q: 'Who owns the intellectual property?', a: 'You do. You and your team own 100% of the IP for anything you build during HackOrbit. We just ask for the right to showcase your project on our platforms.' },
  { q: 'How do I submit my project?', a: 'Submissions will be handled through Devpost. You will need to provide a link to your public GitHub repository, a short demo video (max 3 minutes), and a brief description of your project.' }
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-display uppercase mb-6"
      >
        The <span className="text-[#CCFF00]">FAQ</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-mono text-lg md:text-xl text-[#a0a0a0] max-w-3xl mb-16"
      >
        Got questions? We've got answers. If you can't find what you're looking for here, reach out to us on Discord or Twitter.
      </motion.p>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="border-4 border-[#333] bg-[#0a0a0a]"
          >
            <button 
              className="w-full text-left p-6 flex justify-between items-center hover:bg-[#CCFF00] hover:text-[#050505] transition-colors group"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="text-2xl md:text-3xl font-display uppercase pr-4">{faq.q}</span>
              <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronDown className="w-8 h-8 flex-shrink-0" />
              </motion.div>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden bg-[#050505]"
                >
                  <div className="p-6 font-mono text-lg text-[#a0a0a0] border-t-4 border-[#333]">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
