import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import MagneticButton from './MagneticButton';
import { Menu, X, Cpu } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Tracks', path: '/tracks' },
  { name: 'Schedule', path: '/schedule' },
  { name: 'Prizes', path: '/prizes' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Guide', path: '/guide' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-6 pointer-events-none mix-blend-difference">
      <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
        <MagneticButton>
          <Link to="/" className="flex items-center gap-3 font-display text-3xl uppercase text-[#F4F4F0] hover:text-[#CCFF00] transition-colors group">
            <div className="w-10 h-10 bg-[#CCFF00] text-[#050505] flex items-center justify-center group-hover:bg-[#F4F4F0] transition-colors">
              <Cpu className="w-6 h-6" />
            </div>
            <span>Hack<span className="text-[#CCFF00] group-hover:text-[#F4F4F0] transition-colors">Orbit</span></span>
          </Link>
        </MagneticButton>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <MagneticButton key={link.name}>
                <Link 
                  to={link.path}
                  className={`font-mono text-lg font-bold uppercase transition-colors ${
                    isActive ? 'text-[#CCFF00] border-b-2 border-[#CCFF00]' : 'text-[#F4F4F0] hover:text-[#CCFF00]'
                  }`}
                >
                  {link.name}
                </Link>
              </MagneticButton>
            );
          })}
          <MagneticButton>
            <Link to="/profile" className="font-pixel text-xs uppercase text-[#F4F4F0] hover:text-[#CCFF00] transition-colors border-2 border-[#333] px-4 py-2 hover:border-[#CCFF00]">
              Login
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link to="/register" className="bg-[#CCFF00] text-[#050505] font-display text-xl px-6 py-2 uppercase hover:bg-white transition-colors">
              Register
            </Link>
          </MagneticButton>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#CCFF00] pointer-events-auto"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-[#050505] z-40 flex flex-col items-center justify-center pointer-events-auto">
          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.path;
            return (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="my-4"
              >
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-display text-6xl uppercase transition-colors ${
                    isActive ? 'text-[#CCFF00]' : 'text-[#F4F4F0] hover:text-[#CCFF00]'
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            );
          })}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="my-4">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="font-pixel text-xl uppercase text-[#F4F4F0] hover:text-[#CCFF00] transition-colors"
            >
              [ Login ]
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8">
             <Link to="/register" onClick={() => setIsOpen(false)} className="bg-[#CCFF00] text-[#050505] font-display text-4xl px-8 py-4 uppercase hover:bg-white transition-colors">
              Register Now
            </Link>
          </motion.div>
        </div>
      )}
    </header>
  );
}
