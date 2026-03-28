import { motion } from 'motion/react';
import MagneticButton from '../components/MagneticButton';

export default function Register() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-display uppercase mb-6"
      >
        Join <span className="text-[#CCFF00]">Now</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-mono text-lg md:text-xl text-[#a0a0a0] max-w-3xl mb-16"
      >
        Ready to build? Fill out the form below to secure your spot. Applications are reviewed on a rolling basis. We're looking for passionate builders, regardless of experience level.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-8 md:p-12 border-4 border-[#333] bg-[#0a0a0a]"
      >
        <form className="space-y-8 font-mono" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-lg font-bold mb-3 uppercase text-[#CCFF00]">First Name</label>
              <input type="text" className="w-full bg-[#050505] border-4 border-[#333] p-4 text-[#F4F4F0] focus:outline-none focus:border-[#CCFF00] transition-colors text-lg" placeholder="John" />
            </div>
            <div>
              <label className="block text-lg font-bold mb-3 uppercase text-[#CCFF00]">Last Name</label>
              <input type="text" className="w-full bg-[#050505] border-4 border-[#333] p-4 text-[#F4F4F0] focus:outline-none focus:border-[#CCFF00] transition-colors text-lg" placeholder="Doe" />
            </div>
          </div>
          
          <div>
            <label className="block text-lg font-bold mb-3 uppercase text-[#CCFF00]">Email Address</label>
            <input type="email" className="w-full bg-[#050505] border-4 border-[#333] p-4 text-[#F4F4F0] focus:outline-none focus:border-[#CCFF00] transition-colors text-lg" placeholder="john@example.com" />
          </div>

          <div>
            <label className="block text-lg font-bold mb-3 uppercase text-[#CCFF00]">Primary Role</label>
            <select className="w-full bg-[#050505] border-4 border-[#333] p-4 text-[#F4F4F0] focus:outline-none focus:border-[#CCFF00] transition-colors text-lg appearance-none">
              <option value="" disabled selected>Select your role</option>
              <option value="frontend">Frontend Developer</option>
              <option value="backend">Backend Developer</option>
              <option value="fullstack">Fullstack Developer</option>
              <option value="designer">UI/UX Designer</option>
              <option value="product">Product Manager</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-bold mb-3 uppercase text-[#CCFF00]">GitHub / Portfolio URL</label>
            <input type="url" className="w-full bg-[#050505] border-4 border-[#333] p-4 text-[#F4F4F0] focus:outline-none focus:border-[#CCFF00] transition-colors text-lg" placeholder="https://github.com/johndoe" />
          </div>

          <div>
            <label className="block text-lg font-bold mb-3 uppercase text-[#CCFF00]">Why do you want to join HackOrbit?</label>
            <textarea className="w-full bg-[#050505] border-4 border-[#333] p-4 text-[#F4F4F0] focus:outline-none focus:border-[#CCFF00] transition-colors text-lg h-32 resize-none" placeholder="Tell us what you want to build..."></textarea>
          </div>

          <div className="pt-8">
            <MagneticButton className="w-full">
              <button className="w-full bg-[#CCFF00] text-[#050505] font-display text-3xl py-6 uppercase hover:bg-white transition-colors border-4 border-[#CCFF00] hover:border-white">
                Submit Application
              </button>
            </MagneticButton>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
