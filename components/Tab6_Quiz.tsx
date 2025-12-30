import React, { useState } from 'react';
import { Trophy, RefreshCw } from 'lucide-react';

const questions = [
  {
    q: "Which protocol uses a 3-way handshake?",
    options: ["UDP", "TCP", "IP", "HTTP"],
    a: 1 // TCP
  },
  {
    q: "Which protocol is preferred for multiplayer gaming (player movement)?",
    options: ["TCP", "UDP", "FTP", "SMTP"],
    a: 1 // UDP
  },
  {
    q: "Does UDP guarantee packet ordering?",
    options: ["Yes, always", "Only on Tuesdays", "No", "Yes, but it's slow"],
    a: 2 // No
  }
];

const Tab6Quiz: React.FC = () => {
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [submitted, setSubmitted] = useState(false);

  const score = answers.reduce((acc, val, idx) => (val === questions[idx].a ? acc + 1 : acc), 0);

  const handleSelect = (qIdx: number, oIdx: number) => {
    if (submitted) return;
    const newAnswers = [...answers];
    newAnswers[qIdx] = oIdx;
    setAnswers(newAnswers);
  };

  const reset = () => {
    setAnswers(new Array(questions.length).fill(-1));
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto text-center py-12">
        <div className="mb-8 inline-block p-6 rounded-full bg-cyber-panel border-2 border-cyber-secondary shadow-[0_0_30px_rgba(0,240,255,0.2)]">
          <Trophy size={64} className="text-cyber-secondary" />
        </div>
        <h2 className="text-4xl font-bold text-white mb-4">Quiz Complete!</h2>
        <p className="text-2xl text-gray-300 mb-8">
          You scored <span className="text-cyber-primary font-bold">{score}</span> / {questions.length}
        </p>
        
        <div className="space-y-4 mb-12">
          {score === 3 ? (
            <p className="text-green-400">Perfect! You are a Networking Master.</p>
          ) : score === 2 ? (
            <p className="text-yellow-400">Good job! Just missed one.</p>
          ) : (
            <p className="text-red-400">Review the concepts and try again!</p>
          )}
        </div>

        <button
          onClick={reset}
          className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg flex items-center justify-center gap-2 mx-auto transition-colors"
        >
          <RefreshCw size={20} /> Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Final Knowledge Check</h2>
        <p className="text-gray-400">Test your understanding of TCP vs UDP.</p>
      </div>

      <div className="space-y-6">
        {questions.map((q, qIdx) => (
          <div key={qIdx} className="bg-cyber-panel border border-cyber-border rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">{qIdx + 1}. {q.q}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt, oIdx) => (
                <button
                  key={oIdx}
                  onClick={() => handleSelect(qIdx, oIdx)}
                  className={`
                    p-3 rounded text-left text-sm transition-all border
                    ${answers[qIdx] === oIdx 
                      ? 'bg-cyber-primary text-black border-cyber-primary font-bold' 
                      : 'bg-slate-800 text-gray-400 border-gray-700 hover:bg-slate-700'}
                  `}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-6">
        <button
          onClick={() => setSubmitted(true)}
          disabled={answers.includes(-1)}
          className="px-12 py-4 bg-gradient-to-r from-cyber-secondary to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-lg rounded-full shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
        >
          Submit Answers
        </button>
      </div>
    </div>
  );
};

export default Tab6Quiz;