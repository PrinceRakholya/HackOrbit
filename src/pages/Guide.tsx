import { motion } from 'motion/react';

export default function Guide() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-display uppercase mb-4">
          Terminal <span className="text-[#CCFF00]">Guide</span>
        </h1>
        <p className="font-mono text-lg text-[#a0a0a0]">
          &gt; HOW TO NAVIGATE AND UTILIZE THIS PLATFORM
        </p>
      </motion.div>

      <div className="space-y-12">
        {/* Step 1 */}
        <motion.section
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="border-4 border-[#333] bg-[#0a0a0a] p-8 relative"
        >
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#CCFF00] text-[#050505] font-pixel flex items-center justify-center text-xl border-4 border-[#050505]">
            1
          </div>
          <h2 className="text-3xl font-display uppercase text-[#F4F4F0] mb-4 mt-2">Authentication</h2>
          <p className="font-mono text-[#a0a0a0] mb-4">
            To fully interact with the platform, you must authenticate through the <span className="text-[#CCFF00]">Terminal</span>.
          </p>
          <ul className="list-disc list-inside font-mono text-sm text-[#a0a0a0] space-y-2">
            <li>Click the <span className="text-[#F4F4F0]">[ LOGIN ]</span> button in the top navigation bar.</li>
            <li>Select your preferred authentication method (GitHub, Discord, or Google).</li>
            <li>Once authenticated, you will gain access to your personalized Hacker Dashboard.</li>
          </ul>
        </motion.section>

        {/* Step 2 */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="border-4 border-[#333] bg-[#0a0a0a] p-8 relative"
        >
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#CCFF00] text-[#050505] font-pixel flex items-center justify-center text-xl border-4 border-[#050505]">
            2
          </div>
          <h2 className="text-3xl font-display uppercase text-[#F4F4F0] mb-4 mt-2">Profile Setup</h2>
          <p className="font-mono text-[#a0a0a0] mb-4">
            Your profile is your identity in the HackOrbit ecosystem. Keep it updated to attract teammates and impress judges.
          </p>
          <ul className="list-disc list-inside font-mono text-sm text-[#a0a0a0] space-y-2">
            <li>Navigate to your Profile dashboard.</li>
            <li>Update your <span className="text-[#CCFF00]">SKILL_TREE.dat</span> to reflect your current tech stack.</li>
            <li>Set your team status (Looking for Team, Solo, or Team Full).</li>
            <li>Completing your profile unlocks the <span className="text-[#F4F4F0]">Profile Completed</span> achievement.</li>
          </ul>
        </motion.section>

        {/* Step 3 */}
        <motion.section
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="border-4 border-[#333] bg-[#0a0a0a] p-8 relative"
        >
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#CCFF00] text-[#050505] font-pixel flex items-center justify-center text-xl border-4 border-[#050505]">
            3
          </div>
          <h2 className="text-3xl font-display uppercase text-[#F4F4F0] mb-4 mt-2">Event Registration</h2>
          <p className="font-mono text-[#a0a0a0] mb-4">
            Secure your spot in the upcoming hackathons.
          </p>
          <ul className="list-disc list-inside font-mono text-sm text-[#a0a0a0] space-y-2">
            <li>Visit the <span className="text-[#F4F4F0]">Register</span> page from the main menu.</li>
            <li>Fill out the required participation details.</li>
            <li>Once approved, the event will appear in your <span className="text-[#CCFF00]">REGISTERED_EVENTS.exe</span> log on your profile.</li>
            <li>This action unlocks the <span className="text-[#F4F4F0]">Event Participant</span> achievement.</li>
          </ul>
        </motion.section>

        {/* Step 4 */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="border-4 border-[#333] bg-[#0a0a0a] p-8 relative"
        >
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#CCFF00] text-[#050505] font-pixel flex items-center justify-center text-xl border-4 border-[#050505]">
            4
          </div>
          <h2 className="text-3xl font-display uppercase text-[#F4F4F0] mb-4 mt-2">Unlocking Achievements</h2>
          <p className="font-mono text-[#a0a0a0] mb-4">
            The platform gamifies your experience. Earn badges by completing specific actions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div className="border-2 border-[#555] p-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-[#CCFF00] flex items-center justify-center font-pixel text-[10px] text-[#050505]">!</div>
              <div>
                <h4 className="font-mono font-bold text-xs text-[#F4F4F0]">Early Bird</h4>
                <p className="font-pixel text-[6px] text-[#a0a0a0] mt-1">Register early</p>
              </div>
            </div>
            <div className="border-2 border-[#555] p-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-[#CCFF00] flex items-center justify-center font-pixel text-[10px] text-[#050505]">C</div>
              <div>
                <h4 className="font-mono font-bold text-xs text-[#F4F4F0]">Project Contributor</h4>
                <p className="font-pixel text-[6px] text-[#a0a0a0] mt-1">Submit a project</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
