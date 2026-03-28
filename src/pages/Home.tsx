import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import MagneticButton from '../components/MagneticButton';
import Marquee from '../components/Marquee';

export default function Home() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div className="w-full">
      <section 
        className="min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 max-w-7xl mx-auto relative z-10 group"
        onMouseMove={handleMouseMove}
      >
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-[-1]"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                600px circle at ${mouseX}px ${mouseY}px,
                rgba(204, 255, 0, 0.08),
                transparent 80%
              )
            `,
          }}
        />
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
          <div className="flex-1 w-full flex flex-col items-start justify-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block border-2 border-[#CCFF00] text-[#CCFF00] font-pixel text-[10px] md:text-xs px-4 py-2 uppercase mb-8 w-fit tracking-widest"
        >
          &gt; INIT_HACKATHON_SEQUENCE
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] uppercase mb-8"
        >
          Hack<br />
          <span className="text-[#CCFF00] font-pixel text-4xl md:text-6xl lg:text-8xl tracking-tighter">Orbit</span> <br />
          2026
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-mono text-lg md:text-2xl max-w-3xl mb-12 text-[#a0a0a0]"
        >
          Central India's premier hackathon. 48 hours of pure unfiltered creation. Join hundreds of builders globally to push the boundaries of what's possible. Compete for a ₹25,000+ prize pool.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <MagneticButton>
            <Link to="/register" className="inline-block bg-[#CCFF00] text-[#050505] font-display text-2xl md:text-3xl px-8 py-4 uppercase hover:bg-white transition-colors">
              Register Now
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link to="/tracks" className="inline-block border-4 border-[#F4F4F0] text-[#F4F4F0] font-display text-2xl md:text-3xl px-8 py-4 uppercase hover:bg-[#F4F4F0] hover:text-[#050505] transition-colors">
              View Themes
            </Link>
          </MagneticButton>
        </motion.div>
          </div>
          
          {/* Right Side Animation */}
          <div className="flex-1 w-full flex justify-center items-center relative mt-16 lg:mt-0">
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] flex items-center justify-center scale-90 md:scale-100">
              {/* Outer Orbit */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-[1px] border-[#333] rounded-full"
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 bg-[#CCFF00] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#CCFF00]" />
              </motion.div>
              
              {/* Middle Orbit */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-12 border-[2px] border-dashed border-[#555] rounded-full"
              >
                <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-[#F4F4F0] -translate-x-1/2 translate-y-1/2 shadow-[0_0_10px_#F4F4F0]" />
              </motion.div>

              {/* Inner Orbit */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-24 border-[4px] border-dotted border-[#CCFF00] rounded-full opacity-40"
              />

              {/* Center Core */}
              <div className="absolute flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 border-2 border-[#CCFF00] bg-[#0a0a0a] flex items-center justify-center relative z-10"
                >
                  <span className="font-pixel text-[#CCFF00] text-xs">CORE</span>
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-24 h-24 bg-[#CCFF00] blur-2xl z-0"
                />
              </div>

              {/* Floating Data Nodes */}
              <motion.div
                animate={{ y: [-10, 10, -10], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-10 right-10 font-mono text-xs text-[#a0a0a0] bg-[#050505] border border-[#333] px-2 py-1"
              >
                SYS.ONLINE
              </motion.div>
              <motion.div
                animate={{ y: [10, -10, 10], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-10 font-mono text-xs text-[#CCFF00] bg-[#050505] border border-[#CCFF00] px-2 py-1"
              >
                SYNC: 99%
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Marquee text="₹25K+ PRIZE POOL • 6 THEMES • NATIONAL LEVEL • HACKORBIT 2026 • " />

      <section className="py-24 px-6 max-w-7xl mx-auto border-t-4 border-[#333] relative z-10 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-7xl font-display uppercase mb-8">About <br/><span className="text-[#CCFF00]">The Event</span></h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="font-mono text-lg md:text-xl flex flex-col gap-8 text-[#a0a0a0]"
          >
            <p>
              HackOrbit isn't your typical hackathon. We stripped away the boring sponsor pitches and endless ceremonies to give you what you actually want: time to build. We believe in the power of raw creation and the magic that happens when passionate people come together with a shared goal.
            </p>
            <p>
              Whether you're building the next big Web3 protocol, training a custom LLM, or just making a really cool game, this is your canvas. We provide the platform, the mentors, and the prize pool. You provide the vision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="border-l-4 border-[#CCFF00] pl-6 py-2"
              >
                <p className="font-bold text-[#CCFF00] uppercase text-xl mb-2">When</p>
                <p className="text-[#F4F4F0]">October 15-17, 2026</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="border-l-4 border-[#CCFF00] pl-6 py-2"
              >
                <p className="font-bold text-[#CCFF00] uppercase text-xl mb-2">Where</p>
                <p className="text-[#F4F4F0]">Global Online Event</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto border-t-4 border-[#333] relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="text-5xl md:text-7xl font-display uppercase mb-16 text-center"
        >
          Why <span className="text-[#CCFF00]">Participate?</span>
        </motion.h2>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { title: "Learn & Grow", desc: "Push your limits and learn new technologies in a high-pressure, supportive environment. Access exclusive workshops and mentor sessions." },
            { title: "Network", desc: "Connect with like-minded builders, potential co-founders, and industry experts. Our community extends far beyond the 48-hour event." },
            { title: "Win Big", desc: "Compete for a share of our massive ₹25,000+ prize pool, plus exclusive swag, software credits, and fast-tracked interview opportunities." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              variants={{
                hidden: { opacity: 0, y: 60, scale: 0.9, rotateX: -15 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1, 
                  rotateX: 0,
                  transition: { type: "spring", stiffness: 100, damping: 15 }
                }
              }}
              style={{ perspective: "1000px" }}
              className="p-8 border-4 border-[#333] bg-[#0a0a0a] hover:border-[#CCFF00] transition-colors group"
            >
              <h3 className="text-3xl font-display uppercase mb-4 text-[#F4F4F0] group-hover:text-[#CCFF00] transition-colors">{item.title}</h3>
              <p className="font-mono text-lg text-[#a0a0a0]">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* New Stats Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t-4 border-[#333] relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Hackers", value: "500+" },
            { label: "Hours", value: "48" },
            { label: "Prize Pool", value: "₹25K" },
            { label: "Mentors", value: "20+" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center p-6 border-2 border-[#333] bg-[#0a0a0a]"
            >
              <span className="font-pixel text-2xl md:text-4xl text-[#CCFF00] mb-2">{stat.value}</span>
              <span className="font-mono text-sm text-[#a0a0a0] uppercase tracking-widest">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
