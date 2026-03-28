import { motion } from 'motion/react';

const events = [
  { date: 'Oct 15', time: '12:00 PM', title: 'Opening Ceremony', desc: 'Kickoff, rules, and keynote speakers.' },
  { date: 'Oct 15', time: '01:00 PM', title: 'Hacking Begins', desc: 'Start building. Mentors available on Discord.' },
  { date: 'Oct 15', time: '06:00 PM', title: 'Team Building Mixer', desc: 'Find a team or recruit members for your idea.' },
  { date: 'Oct 16', time: '10:00 AM', title: 'Mentor Office Hours', desc: '1-on-1 sessions with industry experts.' },
  { date: 'Oct 16', time: '02:00 PM', title: 'Workshop: AI Agents', desc: 'Deep dive into building autonomous agents.' },
  { date: 'Oct 16', time: '08:00 PM', title: 'Game Night', desc: 'Take a break. Among Us, Smash Bros, and more.' },
  { date: 'Oct 17', time: '09:00 AM', title: 'Pitch Prep', desc: 'Learn how to present your project effectively.' },
  { date: 'Oct 17', time: '01:00 PM', title: 'Hacking Ends', desc: 'Pencils down. Submit your projects on Devpost.' },
  { date: 'Oct 17', time: '02:00 PM', title: 'Judging Commences', desc: 'Judges review submissions and select finalists.' },
  { date: 'Oct 17', time: '05:00 PM', title: 'Closing Ceremony', desc: 'Winners announced and prizes awarded.' },
];

export default function Schedule() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-24">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-display uppercase mb-6"
      >
        The <span className="text-[#CCFF00]">Schedule</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-mono text-lg md:text-xl text-[#a0a0a0] max-w-3xl mb-16"
      >
        48 hours of non-stop action. We've packed the schedule with workshops, mentor sessions, and just enough breaks to keep you sane. All times are in UTC.
      </motion.p>

      <div className="flex flex-col border-t-4 border-[#333]">
        {events.map((event, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex flex-col md:flex-row border-b-4 border-[#333] py-8 hover:bg-[#CCFF00] hover:text-[#050505] transition-colors group"
          >
            <div className="md:w-1/3 px-6 font-mono text-xl font-bold mb-4 md:mb-0">
              <div>{event.date}</div>
              <div className="text-[#CCFF00] group-hover:text-[#050505]">{event.time}</div>
            </div>
            <div className="md:w-2/3 px-6">
              <h3 className="text-3xl md:text-4xl font-display uppercase mb-2">{event.title}</h3>
              <p className="font-mono text-base text-[#a0a0a0] group-hover:text-[#333] transition-colors">{event.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
