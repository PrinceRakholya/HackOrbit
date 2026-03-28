import { useState } from 'react';
import { motion } from 'motion/react';
import { Github, Mail, MessageSquare } from 'lucide-react';

export default function Profile() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 min-h-[80vh] flex flex-col md:flex-row items-center justify-center gap-12">
        
        {/* Left Side: Terminal Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-1/2 flex flex-col"
        >
          <h1 className="text-5xl md:text-7xl font-display uppercase mb-6 leading-none">
            System <br/><span className="text-[#CCFF00]">Access</span>
          </h1>
          
          <div className="border-l-2 border-[#333] pl-6 py-2 mb-8 space-y-2 font-mono text-sm text-[#a0a0a0]">
            <p className="text-[#CCFF00]">&gt; INITIATING SECURE HANDSHAKE...</p>
            <p>&gt; ESTABLISHING CONNECTION TO MAINFRAME</p>
            <p>&gt; VERIFYING ENCRYPTION KEYS [OK]</p>
            <p>&gt; AWAITING USER CREDENTIALS<span className="animate-pulse text-[#F4F4F0]">_</span></p>
          </div>

          <div className="hidden md:block border-4 border-[#333] p-6 bg-[#0a0a0a] relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#CCFF00] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
            <h3 className="font-pixel text-xs text-[#F4F4F0] mb-4 uppercase">Security Notice</h3>
            <p className="font-mono text-xs text-[#a0a0a0] leading-relaxed">
              Unauthorized access to this system is strictly prohibited. All activities are monitored and logged. By authenticating, you agree to the HackOrbit terms of service and acceptable use policy.
            </p>
          </div>
        </motion.div>

        {/* Right Side: Login Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full md:w-1/2 max-w-md border-4 border-[#333] bg-[#0a0a0a] p-8 flex flex-col gap-6 relative"
        >
          {/* Decorative pixel corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#CCFF00]"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#CCFF00]"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#CCFF00]"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#CCFF00]"></div>

          <div className="flex justify-between items-end mb-2 border-b-2 border-[#333] pb-4">
            <h2 className="font-display text-3xl uppercase text-[#F4F4F0]">Login</h2>
            <span className="font-pixel text-[10px] text-[#CCFF00] uppercase">v2.0.4</span>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <div>
              <label className="block font-pixel text-[10px] text-[#a0a0a0] mb-2 uppercase">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full bg-[#050505] border-2 border-[#333] p-3 text-[#F4F4F0] font-mono focus:outline-none focus:border-[#CCFF00] transition-colors" 
                placeholder="hacker@orbit.com" 
              />
            </div>
            <div>
              <label className="block font-pixel text-[10px] text-[#a0a0a0] mb-2 uppercase flex justify-between">
                <span>Password</span>
                <a href="#" className="text-[#CCFF00] hover:underline">Forgot?</a>
              </label>
              <input 
                type="password" 
                required
                className="w-full bg-[#050505] border-2 border-[#333] p-3 text-[#F4F4F0] font-mono focus:outline-none focus:border-[#CCFF00] transition-colors" 
                placeholder="••••••••" 
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-[#CCFF00] text-[#050505] font-display text-xl py-3 uppercase hover:bg-white transition-colors mt-2"
            >
              Authenticate
            </button>
          </form>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t-2 border-[#333]"></div>
            <span className="flex-shrink-0 mx-4 font-pixel text-[10px] text-[#a0a0a0] uppercase">Or connect with</span>
            <div className="flex-grow border-t-2 border-[#333]"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              type="button"
              onClick={() => setIsLoggedIn(true)}
              className="flex items-center justify-center gap-2 border-2 border-[#F4F4F0] bg-transparent text-[#F4F4F0] hover:bg-[#F4F4F0] hover:text-[#050505] transition-colors py-3 px-4 group"
            >
              <Github className="w-5 h-5" />
              <span className="font-pixel text-[10px] uppercase pt-1">GitHub</span>
            </button>

            <button 
              type="button"
              onClick={() => setIsLoggedIn(true)}
              className="flex items-center justify-center gap-2 border-2 border-[#5865F2] bg-transparent text-[#5865F2] hover:bg-[#5865F2] hover:text-white transition-colors py-3 px-4 group"
            >
              <MessageSquare className="w-5 h-5" />
              <span className="font-pixel text-[10px] uppercase pt-1">Discord</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start gap-12"
      >
        {/* Sidebar / Avatar */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          <div className="border-4 border-[#CCFF00] p-2 bg-[#0a0a0a] relative group">
            <div className="aspect-square bg-[#1a1a1a] flex items-center justify-center overflow-hidden">
              {/* Pixel art placeholder avatar */}
              <div className="grid grid-cols-8 grid-rows-8 w-32 h-32 gap-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`${
                      [10,13,18,21,27,28,35,36,42,45,51,52].includes(i) ? 'bg-[#CCFF00]' : 
                      [26,29,34,37,43,44,50,53].includes(i) ? 'bg-[#F4F4F0]' : 'bg-[#333]'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#CCFF00] text-[#050505] font-pixel text-[10px] px-3 py-2 uppercase border-2 border-[#050505]">
              LVL 42
            </div>
          </div>

          <div className="border-4 border-[#333] p-6 bg-[#0a0a0a]">
            <h2 className="font-display text-3xl uppercase mb-2 text-[#F4F4F0]">Hacker_0x9A</h2>
            <p className="font-mono text-sm text-[#a0a0a0] mb-6">Full Stack Developer & Web3 Enthusiast</p>
            
            <div className="space-y-4 font-pixel text-[10px] text-[#a0a0a0]">
              <div className="flex justify-between border-b border-[#333] pb-2">
                <span>&gt; STATUS:</span>
                <span className="text-[#CCFF00]">ONLINE</span>
              </div>
              <div className="flex justify-between border-b border-[#333] pb-2">
                <span>&gt; TEAM:</span>
                <span className="text-[#F4F4F0]">LOOKING</span>
              </div>
              <div className="flex justify-between pb-2">
                <span>&gt; JOINED:</span>
                <span className="text-[#F4F4F0]">2026-01-15</span>
              </div>
            </div>

            <button 
              onClick={() => setIsLoggedIn(false)}
              className="mt-8 w-full border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-pixel text-[10px] py-3 uppercase transition-colors"
            >
              [ LOGOUT ]
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full md:w-2/3 flex flex-col gap-8">
          <div className="border-4 border-[#333] p-8 bg-[#0a0a0a] relative">
            <h3 className="font-pixel text-sm text-[#CCFF00] mb-6">&gt; REGISTERED_EVENTS.exe</h3>
            
            <div className="border-l-2 border-[#333] pl-6 relative">
              <div className="absolute w-3 h-3 bg-[#CCFF00] -left-[7px] top-1"></div>
              <h4 className="font-display text-2xl uppercase text-[#F4F4F0]">HackOrbit 2026</h4>
              <p className="font-mono text-sm text-[#a0a0a0] mt-1 mb-3">Oct 15-17, 2026 • Global Online</p>
              <div className="inline-block bg-[#CCFF00] text-[#050505] font-pixel text-[8px] px-2 py-1 uppercase">
                CONFIRMED
              </div>
            </div>
          </div>

          <div className="border-4 border-[#333] p-8 bg-[#0a0a0a]">
             <h3 className="font-pixel text-sm text-[#CCFF00] mb-6">&gt; SKILL_TREE.dat</h3>
             <div className="flex flex-wrap gap-3">
               {['React', 'TypeScript', 'Node.js', 'Solidity', 'Python', 'Figma', 'GraphQL'].map((skill) => (
                 <span key={skill} className="border-2 border-[#555] text-[#a0a0a0] font-mono text-sm px-3 py-1 hover:border-[#F4F4F0] hover:text-[#F4F4F0] transition-colors cursor-default">
                   {skill}
                 </span>
               ))}
             </div>
          </div>

          <div className="border-4 border-[#333] p-8 bg-[#0a0a0a]">
             <h3 className="font-pixel text-sm text-[#CCFF00] mb-6">&gt; ACHIEVEMENTS.log</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border-2 border-[#555] p-4 flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                  <div className="w-12 h-12 bg-[#333] flex items-center justify-center font-pixel text-xs text-[#F4F4F0]">?</div>
                  <div>
                    <h4 className="font-mono font-bold text-sm text-[#F4F4F0]">First Commit</h4>
                    <p className="font-pixel text-[8px] text-[#a0a0a0] mt-1">LOCKED</p>
                  </div>
                </div>
                <div className="border-2 border-[#CCFF00] p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#CCFF00] flex items-center justify-center font-pixel text-xs text-[#050505]">!</div>
                  <div>
                    <h4 className="font-mono font-bold text-sm text-[#F4F4F0]">Early Bird</h4>
                    <p className="font-pixel text-[8px] text-[#CCFF00] mt-1">UNLOCKED</p>
                  </div>
                </div>
                <div className="border-2 border-[#CCFF00] p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#CCFF00] flex items-center justify-center font-pixel text-xs text-[#050505]">P</div>
                  <div>
                    <h4 className="font-mono font-bold text-sm text-[#F4F4F0]">Profile Completed</h4>
                    <p className="font-pixel text-[8px] text-[#CCFF00] mt-1">UNLOCKED</p>
                  </div>
                </div>
                <div className="border-2 border-[#CCFF00] p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#CCFF00] flex items-center justify-center font-pixel text-xs text-[#050505]">E</div>
                  <div>
                    <h4 className="font-mono font-bold text-sm text-[#F4F4F0]">Event Participant</h4>
                    <p className="font-pixel text-[8px] text-[#CCFF00] mt-1">UNLOCKED</p>
                  </div>
                </div>
                <div className="border-2 border-[#555] p-4 flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                  <div className="w-12 h-12 bg-[#333] flex items-center justify-center font-pixel text-xs text-[#F4F4F0]">C</div>
                  <div>
                    <h4 className="font-mono font-bold text-sm text-[#F4F4F0]">Project Contributor</h4>
                    <p className="font-pixel text-[8px] text-[#a0a0a0] mt-1">LOCKED</p>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
