import { Link } from 'react-router-dom';
import Marquee from './Marquee';
import MagneticButton from './MagneticButton';

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-[#F4F4F0] pt-20 border-t-4 border-[#333] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 relative z-10">
        
        {/* Brand Section */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-6xl md:text-8xl uppercase mb-6 leading-none">
              Hack<span className="text-[#CCFF00]">Orbit</span>
            </h2>
            <p className="font-mono text-lg max-w-sm text-[#a0a0a0] mb-8">
              The anti-hackathon hackathon. Built for the builders. 48 hours of pure creation.
            </p>
          </div>
          <MagneticButton className="self-start">
            <Link to="/register" className="inline-block bg-[#CCFF00] text-[#050505] font-display text-2xl px-6 py-3 uppercase hover:bg-white transition-colors">
              Join the Orbit
            </Link>
          </MagneticButton>
        </div>

        {/* Links Section */}
        <div className="md:col-span-3 flex flex-col gap-4 font-mono text-lg">
          <h3 className="font-display text-2xl uppercase text-[#CCFF00] mb-2">Explore</h3>
          <Link to="/" className="hover:text-[#CCFF00] transition-colors w-fit">Home</Link>
          <Link to="/tracks" className="hover:text-[#CCFF00] transition-colors w-fit">Tracks</Link>
          <Link to="/schedule" className="hover:text-[#CCFF00] transition-colors w-fit">Schedule</Link>
          <Link to="/prizes" className="hover:text-[#CCFF00] transition-colors w-fit">Prizes</Link>
          <Link to="/faq" className="hover:text-[#CCFF00] transition-colors w-fit">FAQ</Link>
        </div>

        {/* Socials & Contact Section */}
        <div className="md:col-span-4 flex flex-col gap-4 font-mono text-lg">
          <h3 className="font-display text-2xl uppercase text-[#CCFF00] mb-2">Connect</h3>
          <a href="#" className="hover:text-[#CCFF00] transition-colors flex items-center gap-2 w-fit">
            <span className="text-[#CCFF00]">↗</span> Twitter / X
          </a>
          <a href="#" className="hover:text-[#CCFF00] transition-colors flex items-center gap-2 w-fit">
            <span className="text-[#CCFF00]">↗</span> GitHub
          </a>
          <a href="#" className="hover:text-[#CCFF00] transition-colors flex items-center gap-2 w-fit">
            <span className="text-[#CCFF00]">↗</span> Discord
          </a>
          <a href="#" className="hover:text-[#CCFF00] transition-colors flex items-center gap-2 w-fit">
            <span className="text-[#CCFF00]">↗</span> Instagram
          </a>
          
          <div className="mt-8 pt-8 border-t-2 border-[#333]">
            <p className="text-[#a0a0a0] text-sm">hello@hackorbit.tech</p>
            <p className="text-[#a0a0a0] text-sm mt-2">© 2026 HackOrbit. All rights reserved.</p>
          </div>
        </div>
      </div>

      <Marquee text="HACKORBIT 2026 • BUILD BREAK REPEAT • " />
    </footer>
  );
}

