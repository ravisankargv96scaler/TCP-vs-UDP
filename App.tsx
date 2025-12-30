import React, { useState } from 'react';
import { Terminal, Activity, Zap, FileText, Briefcase, HelpCircle, Network } from 'lucide-react';
import Tab1Concept from './components/Tab1_Concept';
import Tab2TCP from './components/Tab2_TCP';
import Tab3UDP from './components/Tab3_UDP';
import Tab4Comparison from './components/Tab4_Comparison';
import Tab5UseCases from './components/Tab5_UseCases';
import Tab6Quiz from './components/Tab6_Quiz';

enum Tab {
  CONCEPT = 'concept',
  TCP = 'tcp',
  UDP = 'udp',
  COMPARE = 'compare',
  CASES = 'cases',
  QUIZ = 'quiz',
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.CONCEPT);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.CONCEPT: return <Tab1Concept />;
      case Tab.TCP: return <Tab2TCP />;
      case Tab.UDP: return <Tab3UDP />;
      case Tab.COMPARE: return <Tab4Comparison />;
      case Tab.CASES: return <Tab5UseCases />;
      case Tab.QUIZ: return <Tab6Quiz />;
      default: return <Tab1Concept />;
    }
  };

  const NavButton = ({ tab, label, icon: Icon }: { tab: Tab; label: string; icon: React.ElementType }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`
        flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2
        ${activeTab === tab 
          ? 'border-cyber-secondary text-cyber-secondary bg-cyber-secondary/10' 
          : 'border-transparent text-gray-400 hover:text-gray-200 hover:bg-white/5'}
      `}
    >
      <Icon size={16} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 font-sans selection:bg-cyber-secondary/30">
      {/* Header */}
      <header className="border-b border-cyber-border bg-cyber-panel/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3 text-cyber-primary">
              <Network className="w-8 h-8" />
              <h1 className="text-xl font-bold tracking-tight font-mono">NETPROTO<span className="text-white">_EXPLORER</span></h1>
            </div>
            <div className="text-xs font-mono text-gray-500 hidden md:block">
              SYSTEM_STATUS: ONLINE
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="flex overflow-x-auto no-scrollbar -mb-px">
            <NavButton tab={Tab.CONCEPT} label="Concept" icon={Terminal} />
            <NavButton tab={Tab.TCP} label="TCP Core" icon={Activity} />
            <NavButton tab={Tab.UDP} label="UDP Speed" icon={Zap} />
            <NavButton tab={Tab.COMPARE} label="Compare" icon={FileText} />
            <NavButton tab={Tab.CASES} label="Use Cases" icon={Briefcase} />
            <NavButton tab={Tab.QUIZ} label="Quiz" icon={HelpCircle} />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="min-h-[600px] transition-all duration-300">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cyber-border mt-12 py-8 bg-cyber-panel">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm font-mono">
          <p>TRANSMISSION_COMPLETE // END_OF_LINE</p>
        </div>
      </footer>
    </div>
  );
};

export default App;