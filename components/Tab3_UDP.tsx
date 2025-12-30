import React, { useState, useEffect, useRef } from 'react';
import { Zap, Wifi, WifiOff } from 'lucide-react';

const Tab3UDP: React.FC = () => {
  const [packetLoss, setPacketLoss] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);
  
  // Simulation State
  const ballRef = useRef({ x: 50, y: 50, vx: 4, vy: 3 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      // 1. Update Physics (Server side reality) - Always happens regardless of loss
      const ball = ballRef.current;
      ball.x += ball.vx;
      ball.y += ball.vy;

      // Bounce logic
      if (ball.x + 10 > canvas.width || ball.x - 10 < 0) ball.vx *= -1;
      if (ball.y + 10 > canvas.height || ball.y - 10 < 0) ball.vy *= -1;

      // 2. Simulate Network Transmission
      const isPacketLost = Math.random() < (packetLoss / 100);

      // 3. Render (Client side view)
      if (!isPacketLost) {
        // Clear previous frame
        // To simulate "video" better, we might sometimes NOT clear if we want trails, 
        // but for UDP "glitch", we usually just miss updates or get corrupted blocks.
        // Let's keep it simple: if packet arrives, we draw the fresh frame.
        // If packet is lost, we just DON'T draw anything new, so the user sees the OLD frame (stutter).
        
        ctx.fillStyle = '#0d1117'; // Background color
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw Grid
        ctx.strokeStyle = '#30363d';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for(let i=0; i<canvas.width; i+=20) { ctx.moveTo(i,0); ctx.lineTo(i, canvas.height); }
        for(let i=0; i<canvas.height; i+=20) { ctx.moveTo(0,i); ctx.lineTo(canvas.width, i); }
        ctx.stroke();

        // Draw Ball
        ctx.fillStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        // Packet Lost!
        // Visual effect: The screen doesn't update (freeze/stutter) 
        // OR we draw a "glitch" artifact.
        
        // Let's add a random glitch rectangle to show corruption
        ctx.fillStyle = `rgba(${Math.random()*255}, ${Math.random()*255}, 255, 0.5)`;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const w = Math.random() * 50 + 10;
        const h = Math.random() * 50 + 10;
        ctx.fillRect(x, y, w, h);
      }

      frameRef.current = requestAnimationFrame(render);
    };

    frameRef.current = requestAnimationFrame(render);

    return () => cancelAnimationFrame(frameRef.current);
  }, [packetLoss]);

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-3xl font-bold text-cyber-accent mb-4 flex items-center gap-2">
          <Zap className="fill-current" /> UDP Speed & Chaos
        </h2>
        <p className="text-gray-300 mb-6 leading-relaxed">
          UDP is the "Fire and Forget" protocol. It doesn't care if data arrives.
          It just blasts packets as fast as possible.
        </p>
        
        <div className="bg-cyber-panel border border-cyber-border p-6 rounded-xl space-y-6">
          <div className="flex justify-between items-center text-sm font-mono text-gray-400">
            <span>PACKET_LOSS: {packetLoss}%</span>
            {packetLoss > 0 ? <WifiOff className="text-red-500 animate-pulse" /> : <Wifi className="text-green-500" />}
          </div>
          
          <input
            type="range"
            min="0"
            max="40"
            step="1"
            value={packetLoss}
            onChange={(e) => setPacketLoss(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
          />
          
          <div className="text-xs text-gray-500">
            Drag slider to simulate bad network conditions. Notice how the ball "teleports" or "stutters"? 
            That's because the stream <strong>never pauses</strong> to wait for lost data. It just keeps going.
          </div>
        </div>

        <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border-l-4 border-cyber-accent">
          <h4 className="font-bold text-cyber-accent mb-1">Why use this?</h4>
          <p className="text-sm text-gray-400">
            In video games or Zoom calls, a slight glitch is better than a 3-second delay. 
            You'd rather see a character teleport slightly than have the whole game freeze while waiting for a single packet.
          </p>
        </div>
      </div>

      <div className="relative">
        {/* Monitor Frame */}
        <div className="bg-gray-800 p-2 rounded-t-lg flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-xs font-mono text-gray-500 ml-2">live_stream_v1.0.exe</span>
        </div>
        <div className="border-4 border-gray-800 rounded-b-lg overflow-hidden bg-black relative">
           <canvas 
             ref={canvasRef} 
             width={500} 
             height={350} 
             className="w-full h-auto block"
           />
           {/* Overlay UI */}
           <div className="absolute top-4 left-4 font-mono text-xs text-cyber-secondary bg-black/50 px-2 py-1 rounded">
             PROTOCOL: UDP<br/>
             LATENCY: 12ms<br/>
             FPS: 60
           </div>
           {packetLoss > 10 && (
             <div className="absolute bottom-4 right-4 text-red-500 font-bold font-mono animate-pulse bg-black/80 px-2">
               ⚠ SIGNAL UNSTABLE
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Tab3UDP;