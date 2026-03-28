import { useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';

export default function Background() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y3 = useTransform(scrollY, [0, 1000], [0, 100]);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });
  const reverseSmoothX = useTransform(smoothX, (v) => -v);
  const reverseSmoothY = useTransform(smoothY, (v) => -v);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x * 40);
      mouseY.set(y * 40);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050505]">
      <div className="noise opacity-40"></div>
      
      {/* Static Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
      
      {/* Scrolling Grid Container with Mouse Parallax */}
      <motion.div style={{ y: y1, x: smoothX }} className="absolute inset-0">
        <motion.div 
          animate={{
            y: [0, 64],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-100%] bg-[linear-gradient(to_right,#CCFF00_1px,transparent_1px),linear-gradient(to_bottom,#CCFF00_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_10%,transparent_60%)] opacity-[0.15]"
        />
      </motion.div>

      {/* Glowing Orbs with Scroll & Mouse Parallax */}
      <motion.div
        style={{ y: y2, x: reverseSmoothX }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full mix-blend-screen filter blur-[100px] bg-[#CCFF00]"
      />
      <motion.div
        style={{ y: y3, x: smoothY }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] rounded-full mix-blend-screen filter blur-[120px] bg-purple-600"
      />

      {/* Floating Pixel Elements with Mouse Parallax */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] right-[15%] text-[#CCFF00] font-pixel text-2xl pointer-events-none select-none"
      >
        [0x1A]
      </motion.div>
      <motion.div
        style={{ x: reverseSmoothX, y: reverseSmoothY }}
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[25%] left-[10%] text-[#F4F4F0] font-pixel text-xl pointer-events-none select-none"
      >
        SYS.REQ
      </motion.div>
      <motion.div
        style={{ x: smoothY, y: reverseSmoothX }}
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[45%] left-[45%] text-purple-500 font-pixel text-4xl pointer-events-none select-none"
      >
        *
      </motion.div>

      {/* New: Binary Code Block */}
      <motion.div
        style={{ x: reverseSmoothY, y: smoothX }}
        animate={{ opacity: [0.05, 0.2, 0.05] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-[60%] right-[30%] text-[#CCFF00] font-mono text-xs opacity-10 pointer-events-none select-none rotate-90 tracking-widest"
      >
        01001011 01100101 01111001
      </motion.div>

      {/* New: Rotating Crosshair */}
      <motion.div
        style={{ x: smoothX, y: reverseSmoothY }}
        animate={{ rotate: 360, opacity: [0.1, 0.3, 0.1] }}
        transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-[40%] right-[15%] text-[#F4F4F0] font-mono text-sm pointer-events-none select-none"
      >
        [ + ]
      </motion.div>

      {/* New: Vertical Data Stream */}
      <motion.div
        style={{ y: y1, x: reverseSmoothX }}
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-[20%] left-[5%] text-purple-500 font-mono text-xs pointer-events-none select-none flex flex-col gap-1"
      >
        <span>DATA.01</span>
        <span>DATA.02</span>
        <span>DATA.03</span>
      </motion.div>

      {/* New: Sweeping Scanner Line */}
      <motion.div
        animate={{ y: ["-10vh", "110vh"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent opacity-20 shadow-[0_0_15px_#CCFF00] pointer-events-none"
      />
    </div>
  );
}

