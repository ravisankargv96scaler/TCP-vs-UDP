import React, { useState } from 'react';

const Tab4Comparison: React.FC = () => {
  const [hoverRow, setHoverRow] = useState<string | null>(null);

  const data = [
    { id: 'reliability', feature: 'Reliability', tcp: 'Guaranteed (Ack + Retries)', udp: 'Best Effort (No guarantees)', winner: 'tcp' },
    { id: 'ordering', feature: 'Ordering', tcp: 'Guaranteed (1, 2, 3...)', udp: 'None (1, 3, 2...)', winner: 'tcp' },
    { id: 'speed', feature: 'Speed', tcp: 'Slower (High Overhead)', udp: 'Fast (Low Overhead)', winner: 'udp' },
    { id: 'connection', feature: 'Method', tcp: 'Connection-oriented (Stateful)', udp: 'Connectionless (Stateless)', winner: 'udp' },
    { id: 'header', feature: 'Header Size', tcp: '20-60 Bytes (Heavy)', udp: '8 Bytes (Lightweight)', winner: 'udp' },
    { id: 'flow', feature: 'Flow Control', tcp: 'Yes (Prevents congestion)', udp: 'No (Floods network)', winner: 'tcp' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Technical Breakdown</h2>
      
      <div className="overflow-hidden rounded-xl border border-cyber-border bg-cyber-panel shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 border-b border-cyber-border text-sm uppercase tracking-wider text-gray-400">
              <th className="p-4 font-mono">Feature</th>
              <th className="p-4 text-cyber-primary font-bold">TCP</th>
              <th className="p-4 text-cyber-accent font-bold">UDP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cyber-border/30">
            {data.map((row) => (
              <tr 
                key={row.id}
                onMouseEnter={() => setHoverRow(row.id)}
                onMouseLeave={() => setHoverRow(null)}
                className={`transition-colors duration-200 cursor-default ${hoverRow === row.id ? 'bg-white/5' : ''}`}
              >
                <td className="p-4 font-medium text-gray-300">{row.feature}</td>
                <td className={`p-4 transition-colors ${hoverRow === row.id && row.winner === 'tcp' ? 'text-cyber-primary font-bold shadow-[inset_2px_0_0_0_#00ff41]' : 'text-gray-400'}`}>
                  {row.tcp}
                </td>
                <td className={`p-4 transition-colors ${hoverRow === row.id && row.winner === 'udp' ? 'text-cyber-accent font-bold shadow-[inset_2px_0_0_0_#ff00ff]' : 'text-gray-400'}`}>
                  {row.udp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-500 font-mono text-center">
        <div className="p-4 rounded border border-cyber-border bg-black/20">
          <span className="text-cyber-primary block text-lg font-bold mb-1">TCP</span>
          Use for Web (HTTP), Email (SMTP), Files (FTP)
        </div>
        <div className="p-4 rounded border-cyber-border border bg-black/20">
          <span className="text-cyber-accent block text-lg font-bold mb-1">UDP</span>
          Use for Gaming, Streaming, VoIP, DNS
        </div>
      </div>
    </div>
  );
};

export default Tab4Comparison;