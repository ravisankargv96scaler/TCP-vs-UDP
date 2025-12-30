import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, RefreshCcw, ShieldCheck, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Tab2TCP: React.FC = () => {
  const [activeSim, setActiveSim] = useState<'handshake' | 'loss'>('handshake');
  
  // Handshake State
  const [handshakeStep, setHandshakeStep] = useState(0); // 0: Idle, 1: SYN, 2: SYN-ACK, 3: ACK, 4: Connected
  
  // Loss State
  const [packets, setPackets] = useState<{id: number, status: 'pending' | 'sent' | 'lost' | 'acked'}[]>([
    {id: 1, status: 'pending'},
    {id: 2, status: 'pending'},
    {id: 3, status: 'pending'}
  ]);
  const [isSimulatingLoss, setIsSimulatingLoss] = useState(false);

  // Handshake Logic
  const startHandshake = () => {
    if (handshakeStep > 0 && handshakeStep < 4) return;
    setHandshakeStep(1); // SYN starts
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (handshakeStep === 1) {
      timer = setTimeout(() => setHandshakeStep(2), 2000);
    } else if (handshakeStep === 2) {
      timer = setTimeout(() => setHandshakeStep(3), 2000);
    } else if (handshakeStep === 3) {
      timer = setTimeout(() => setHandshakeStep(4), 2000);
    }
    return () => clearTimeout(timer);
  }, [handshakeStep]);

  // Loss Simulation Logic
  const startLossSim = async () => {
    if (isSimulatingLoss) return;
    setIsSimulatingLoss(true);
    // Reset
    setPackets([
      {id: 1, status: 'pending'},
      {id: 2, status: 'pending'},
      {id: 3, status: 'pending'}
    ]);

    const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

    // Send 1
    await delay(500);
    setPackets(prev => prev.map(p => p.id === 1 ? { ...p, status: 'acked' } : p));
    
    // Send 2 (Loss)
    await delay(1000);
    setPackets(prev => prev.map(p => p.id === 2 ? { ...p, status: 'lost' } : p));
    
    // Send 3
    await delay(500);
    setPackets(prev => prev.map(p => p.id === 3 ? { ...p, status: 'acked' } : p));

    // Wait for timeout on 2
    await delay(1500);
    // Resend 2
    setPackets(prev => prev.map(p => p.id === 2 ? { ...p, status: 'sent' } : p)); // Re-sending
    await delay(1000);
    setPackets(prev => prev.map(p => p.id === 2 ? { ...p, status: 'acked' } : p));
    
    setIsSimulatingLoss(false);
  };

  return (
    <div className="space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-cyber-primary flex items-center justify-center gap-2">
          <ShieldCheck /> TCP Reliability Engine
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          TCP guarantees delivery. It uses a "Handshake" to establish rules, and "Retransmission" to fix errors.
        </p>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => setActiveSim('handshake')}
          className={`px-6 py-2 rounded-full font-mono text-sm border transition-all ${activeSim === 'handshake' ? 'bg-cyber-primary/20 border-cyber-primary text-cyber-primary' : 'border-gray-700 text-gray-500'}`}
        >
          1. The 3-Way Handshake
        </button>
        <button
          onClick={() => setActiveSim('loss')}
          className={`px-6 py-2 rounded-full font-mono text-sm border transition-all ${activeSim === 'loss' ? 'bg-red-500/20 border-red-500 text-red-400' : 'border-gray-700 text-gray-500'}`}
        >
          2. Packet Loss & Recovery
        </button>
      </div>

      <div className="bg-cyber-panel border border-cyber-border rounded-xl p-8 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(48,54,61,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(48,54,61,0.2)_1px,transparent_1px)] bg-[size:20px_20px]" />

        {/* --- HANDSHAKE SIMULATOR --- */}
        {activeSim === 'handshake' && (
          <div className="w-full max-w-3xl z-10">
            <div className="flex justify-between items-center mb-12 px-12">
              <div className="flex flex-col items-center gap-2">
                <div className={`w-20 h-20 rounded-lg flex items-center justify-center border-2 transition-all ${handshakeStep === 4 ? 'bg-green-900/50 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-slate-800 border-gray-600'}`}>
                  <span className="font-mono font-bold">CLIENT</span>
                </div>
                <div className="text-xs font-mono text-gray-500">Port: 54321</div>
              </div>

              <div className="flex-1 mx-8 relative h-20 flex items-center justify-center">
                 {/* Connection Status Line */}
                 <div className={`absolute top-1/2 w-full h-1 transition-colors duration-1000 ${handshakeStep === 4 ? 'bg-green-500' : 'bg-gray-700'}`} />
                 
                 {/* Arrows */}
                 <AnimatePresence mode='wait'>
                    {handshakeStep === 1 && (
                      <motion.div 
                        initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute bg-cyber-primary text-black px-3 py-1 rounded text-xs font-bold flex items-center gap-1"
                      >
                        SYN <ArrowRight size={14} />
                      </motion.div>
                    )}
                    {handshakeStep === 2 && (
                      <motion.div 
                        initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -100, opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute bg-cyber-secondary text-black px-3 py-1 rounded text-xs font-bold flex items-center gap-1"
                      >
                        <ArrowLeft size={14} /> SYN-ACK
                      </motion.div>
                    )}
                    {handshakeStep === 3 && (
                      <motion.div 
                        initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute bg-cyber-primary text-black px-3 py-1 rounded text-xs font-bold flex items-center gap-1"
                      >
                        ACK <ArrowRight size={14} />
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className={`w-20 h-20 rounded-lg flex items-center justify-center border-2 transition-all ${handshakeStep === 4 ? 'bg-green-900/50 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-slate-800 border-gray-600'}`}>
                  <span className="font-mono font-bold">SERVER</span>
                </div>
                <div className="text-xs font-mono text-gray-500">Port: 80</div>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="h-8 text-sm font-mono text-cyber-secondary">
                {handshakeStep === 0 && "Ready to connect..."}
                {handshakeStep === 1 && "Step 1: Client sends SYN (Synchronize) to request connection."}
                {handshakeStep === 2 && "Step 2: Server sends SYN-ACK (Synchronize + Acknowledge)."}
                {handshakeStep === 3 && "Step 3: Client sends ACK. Connection established!"}
                {handshakeStep === 4 && "Status: CONNECTED. Data transfer can begin."}
              </div>
              <button
                onClick={startHandshake}
                disabled={handshakeStep !== 0 && handshakeStep !== 4}
                className="px-8 py-3 bg-cyber-primary text-black font-bold rounded hover:bg-green-400 disabled:opacity-50 transition-colors"
              >
                {handshakeStep === 4 ? "Re-Connect" : "Initialize Connection"}
              </button>
              {handshakeStep === 4 && (
                 <button onClick={() => setHandshakeStep(0)} className="ml-4 text-xs underline text-gray-500">Reset</button>
              )}
            </div>
          </div>
        )}

        {/* --- PACKET LOSS SIMULATOR --- */}
        {activeSim === 'loss' && (
           <div className="w-full max-w-3xl z-10 flex flex-col gap-8">
             <div className="flex justify-between items-center px-12 relative">
                {/* Track */}
                <div className="absolute top-1/2 left-20 right-20 h-1 bg-gray-700 -z-10" />

                <div className="flex flex-col items-center z-10 bg-cyber-panel p-2">
                  <div className="w-16 h-16 rounded bg-blue-600 flex items-center justify-center font-bold">SENDER</div>
                </div>

                <div className="flex-1 relative h-20">
                   {packets.map((pkt) => (
                      <motion.div
                        key={pkt.id}
                        initial={{ x: 0, opacity: 1 }}
                        animate={{ 
                           x: pkt.status === 'pending' ? 0 : pkt.status === 'sent' ? '40%' : '100%',
                           opacity: pkt.status === 'lost' ? 0 : 1,
                           backgroundColor: pkt.status === 'lost' ? '#ef4444' : '#00ff41'
                        }}
                        transition={{ duration: pkt.status === 'sent' ? 1 : 1.5, ease: "linear" }}
                        className={`absolute top-1/2 -mt-4 w-8 h-8 rounded text-black font-bold flex items-center justify-center text-xs shadow-lg`}
                        style={{ left: `${(pkt.id - 1) * 10}%` }} // Stagger start positions slightly
                      >
                        {pkt.id}
                      </motion.div>
                   ))}
                </div>

                <div className="flex flex-col items-center z-10 bg-cyber-panel p-2">
                  <div className="w-16 h-16 rounded bg-purple-600 flex items-center justify-center font-bold">RECEIVER</div>
                </div>
             </div>

             <div className="grid grid-cols-3 gap-4 text-center">
                {packets.map(p => (
                   <div key={p.id} className={`p-2 rounded border ${p.status === 'lost' ? 'border-red-500 bg-red-900/20 text-red-400' : p.status === 'acked' ? 'border-green-500 bg-green-900/20 text-green-400' : 'border-gray-700 bg-gray-800'}`}>
                      <div className="text-xs font-mono uppercase mb-1">Packet {p.id}</div>
                      <div className="font-bold text-sm">
                         {p.status === 'pending' && "Waiting"}
                         {p.status === 'sent' && "Sending..."}
                         {p.status === 'lost' && <span className="flex items-center justify-center gap-1"><AlertTriangle size={12}/> LOST</span>}
                         {p.status === 'acked' && "DELIVERED"}
                      </div>
                   </div>
                ))}
             </div>

             <div className="text-center">
               <button
                  onClick={startLossSim}
                  disabled={isSimulatingLoss}
                  className="px-8 py-3 bg-red-500 text-white font-bold rounded hover:bg-red-600 disabled:opacity-50 transition-colors"
               >
                 {isSimulatingLoss ? "Simulating Network..." : "Simulate Packet Loss"}
               </button>
               <p className="mt-4 text-xs text-gray-500 font-mono">
                 Watch Packet 2. It will fail, the sender will wait (timeout), and then automatically resend it.
               </p>
             </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default Tab2TCP;