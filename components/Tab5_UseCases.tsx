import React, { useState } from 'react';
import { Mail, Video, Download, Check, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const scenarios = [
  {
    id: 1,
    title: "Sending an Important Email",
    desc: "You are sending a legal contract to a client via email.",
    icon: Mail,
    correct: 'TCP',
    reason: "Emails must be accurate. A missing character could change 'Deal' to 'Dead'. TCP guarantees everything arrives perfectly."
  },
  {
    id: 2,
    title: "Live Video Conference",
    desc: "You are on a Zoom call with 20 colleagues.",
    icon: Video,
    correct: 'UDP',
    reason: "Real-time communication needs speed. If a video frame is lost, it's better to skip it than pause the whole call to retrieve it."
  },
  {
    id: 3,
    title: "Downloading a Game Installer",
    desc: "Downloading a 50GB game file from Steam.",
    icon: Download,
    correct: 'TCP',
    reason: "Files cannot be corrupted. If a single byte is wrong, the installer will crash. We need guaranteed ordering and integrity."
  }
];

const Tab5UseCases: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<'TCP' | 'UDP' | null>(null);
  
  const current = scenarios[currentIdx];
  const isCorrect = selected === current.correct;

  const next = () => {
    setSelected(null);
    setCurrentIdx((prev) => (prev + 1) % scenarios.length);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">The Architect's Choice</h2>
        <p className="text-gray-400">You are the System Architect. Choose the right protocol for the job.</p>
      </div>

      <div className="bg-cyber-panel border border-cyber-border rounded-2xl overflow-hidden shadow-2xl relative min-h-[400px]">
        {/* Progress Bar */}
        <div className="h-1 w-full bg-slate-800">
          <div 
            className="h-full bg-cyber-secondary transition-all duration-300"
            style={{ width: `${((currentIdx + 1) / scenarios.length) * 100}%` }}
          />
        </div>

        <div className="p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center text-cyber-secondary border-2 border-slate-700">
              <current.icon size={40} />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-center text-white mb-2">{current.title}</h3>
          <p className="text-center text-gray-400 mb-8">{current.desc}</p>

          {!selected ? (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setSelected('TCP')}
                className="py-4 rounded-xl border-2 border-cyber-primary/50 hover:bg-cyber-primary hover:text-black hover:border-cyber-primary transition-all font-bold text-cyber-primary"
              >
                TCP
              </button>
              <button
                onClick={() => setSelected('UDP')}
                className="py-4 rounded-xl border-2 border-cyber-accent/50 hover:bg-cyber-accent hover:text-black hover:border-cyber-accent transition-all font-bold text-cyber-accent"
              >
                UDP
              </button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl p-6 border-2 ${isCorrect ? 'border-green-500 bg-green-900/20' : 'border-red-500 bg-red-900/20'}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-full ${isCorrect ? 'bg-green-500 text-black' : 'bg-red-500 text-white'}`}>
                  {isCorrect ? <Check size={24} /> : <X size={24} />}
                </div>
                <div>
                  <h4 className={`text-lg font-bold mb-2 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {isCorrect ? 'Correct!' : 'Not quite...'}
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {current.reason}
                  </p>
                  <button 
                    onClick={next}
                    className="flex items-center gap-2 text-sm font-bold text-white hover:text-cyber-secondary transition-colors"
                  >
                    NEXT SCENARIO <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tab5UseCases;