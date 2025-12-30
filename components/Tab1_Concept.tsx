import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle2, Plane, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Mode = 'TCP' | 'UDP';
type Status = 'idle' | 'sending' | 'server_processing' | 'returning' | 'delivered';

const Tab1Concept: React.FC = () => {
  const [mode, setMode] = useState<Mode>('TCP');
  const [status, setStatus] = useState<Status>('idle');
  const [log, setLog] = useState<string[]>([]);

  const addToLog = (msg: string) => setLog(prev => [msg, ...prev].slice(0, 5));

  const handleSend = () => {
    if (status !== 'idle') return;
    setStatus('sending');
    setLog([]);

    if (mode === 'TCP') {
      addToLog("> [TCP] Initiating registered mail sequence...");
      setTimeout(() => {
        setStatus('server_processing');
        addToLog("> [TCP] Server received mail. Signing receipt...");
        setTimeout(() => {
          setStatus('returning');
          addToLog("> [TCP] Receipt returning to sender...");
          setTimeout(() => {
            setStatus('delivered');
            addToLog("> [TCP] ACKNOWLEDGEMENT RECEIVED. Delivery confirmed.");
            setTimeout(() => setStatus('idle'), 2000);
          }, 1500);
        }, 1500);
      }, 1500);
    } else {
      addToLog("> [UDP] Throwing paper plane!");
      setTimeout(() => {
        setStatus('delivered');
        addToLog("> [UDP] Sent. Did it arrive? Who knows.");
        setTimeout(() => setStatus('idle'), 1000);
      }, 600);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Simulation Area */}
      <div className="bg-cyber-panel border border-cyber-border rounded-xl p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-secondary to-transparent opacity-20" />
        
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="text-cyber-secondary">01</span> The Analogy
        </h2>

        {/* Controls */}
        <div className="flex gap-4 mb-8 bg-black/20 p-2 rounded-lg">
          <button
            onClick={() => { setMode('TCP'); setStatus('idle'); setLog([]); }}
            className={`flex-1 py-2 px-4 rounded transition-all font-mono text-sm ${mode === 'TCP' ? 'bg-cyber-primary text-black font-bold' : 'text-gray-400 hover:bg-white/5'}`}
          >
            TCP (Registered Mail)
          </button>
          <button
            onClick={() => { setMode('UDP'); setStatus('idle'); setLog([]); }}
            className={`flex-1 py-2 px-4 rounded transition-all font-mono text-sm ${mode === 'UDP' ? 'bg-cyber-accent text-black font-bold' : 'text-gray-400 hover:bg-white/5'}`}
          >
            UDP (Postcard)
          </button>
        </div>

        {/* Visual Stage */}
        <div className="relative h-64 bg-black/40 rounded-lg border border-cyber-border/50 mb-6 flex items-center justify-between px-12 overflow-hidden">
          {/* Client */}
          <div className="flex flex-col items-center z-10">
            <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center border-2 border-gray-500">
              <span className="text-xs font-mono text-gray-300">SENDER</span>
            </div>
          </div>

          {/* Animation Layer */}
          <div className="absolute inset-0 pointer-events-none">
            {/* TCP Animation */}
            <AnimatePresence>
              {mode === 'TCP' && status !== 'idle' && (
                <>
                  {/* Forward Message */}
                  {status === 'sending' && (
                    <motion.div
                      initial={{ left: '15%', opacity: 0 }}
                      animate={{ left: '80%', opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      className="absolute top-1/2 -translate-y-1/2 text-cyber-primary"
                    >
                      <Mail size={32} />
                    </motion.div>
                  )}
                  {/* Receipt Back */}
                  {status === 'returning' && (
                    <motion.div
                      initial={{ left: '80%', opacity: 0 }}
                      animate={{ left: '15%', opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      className="absolute top-1/2 -translate-y-1/2 text-green-400"
                    >
                      <div className="bg-green-900/80 p-1 rounded border border-green-500">
                        <CheckCircle2 size={24} />
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </AnimatePresence>

             {/* UDP Animation */}
             <AnimatePresence>
              {mode === 'UDP' && status !== 'idle' && status !== 'delivered' && (
                <motion.div
                  initial={{ left: '15%', opacity: 0, rotate: 0 }}
                  animate={{ left: '120%', opacity: 1, rotate: 10, y: [0, -20, 10, -50] }}
                  transition={{ duration: 0.6, ease: "linear" }}
                  className="absolute top-1/2 -translate-y-1/2 text-cyber-accent"
                >
                  <Plane size={32} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Server */}
          <div className="flex flex-col items-center z-10">
             <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center border-2 border-gray-500 relative">
              <span className="text-xs font-mono text-gray-300">RECEIVER</span>
              {status === 'server_processing' && (
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyber-primary rounded-full animate-ping" />
              )}
            </div>
          </div>
        </div>

        <button
          onClick={handleSend}
          disabled={status !== 'idle'}
          className="w-full py-4 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 border border-cyber-border rounded-lg flex items-center justify-center gap-2 font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {status === 'idle' ? <><Send size={20} /> SEND MESSAGE</> : <span className="animate-pulse">TRANSMITTING...</span>}
        </button>

        {/* Terminal Log */}
        <div className="mt-6 font-mono text-xs bg-black p-4 rounded h-32 overflow-hidden border border-cyber-border/30">
          {log.map((line, i) => (
            <div key={i} className="mb-1 text-cyber-secondary/80">{line}</div>
          ))}
          {log.length === 0 && <span className="text-gray-600 animate-pulse">_waiting_for_input</span>}
        </div>
      </div>

      {/* Explanation */}
      <div className="space-y-6">
        <div className={`p-6 rounded-xl border-l-4 transition-all ${mode === 'TCP' ? 'bg-cyber-primary/10 border-cyber-primary' : 'bg-slate-800/50 border-gray-700'}`}>
          <h3 className="text-xl font-bold text-cyber-primary mb-2 flex items-center gap-2">
            <Mail size={20} /> TCP: Registered Mail
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            Transmission Control Protocol is like sending a registered letter. You care deeply about <b>reliability</b>.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-primary shrink-0" /> Requires a connection before sending.</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-primary shrink-0" /> Receiver sends a receipt (ACK) for every package.</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-primary shrink-0" /> If the receipt doesn't come, you send it again.</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-primary shrink-0" /> <b>Cost:</b> Slower due to back-and-forth communication.</li>
          </ul>
        </div>

        <div className={`p-6 rounded-xl border-l-4 transition-all ${mode === 'UDP' ? 'bg-cyber-accent/10 border-cyber-accent' : 'bg-slate-800/50 border-gray-700'}`}>
          <h3 className="text-xl font-bold text-cyber-accent mb-2 flex items-center gap-2">
            <Plane size={20} /> UDP: The Postcard
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            User Datagram Protocol is like throwing postcards (or paper planes) into the wind. You care about <b>speed</b>.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-accent shrink-0" /> No connection setup needed. Just send.</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-accent shrink-0" /> No receipts. Did it arrive? We assume so.</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-accent shrink-0" /> If a packet drops, it's gone forever.</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="text-cyber-accent shrink-0" /> <b>Benefit:</b> Extremely fast and low latency.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Tab1Concept;