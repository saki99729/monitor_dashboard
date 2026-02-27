
import React from 'react';

interface WelcomeModalProps {
  onEnter: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-xl p-4">
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(16,185,129,0.15)] animate-in fade-in zoom-in duration-500">
        <div className="relative h-48 bg-gradient-to-br from-emerald-900/40 to-slate-900 flex items-center justify-center overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px]"></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-4 animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-white uppercase">EcoWatch <span className="text-emerald-500">Pro</span></h1>
          </div>
        </div>

        <div className="p-8 text-center">
          <h2 className="text-xl font-bold text-slate-100 mb-2">Initialize Ecosystem Access</h2>
          <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto leading-relaxed">
            Welcome to the Global Conservation Sector 01. The system is currently monitoring <span className="text-emerald-400 font-bold">5 Flora/Fauna Clusters</span> and <span className="text-amber-400 font-bold">12 Active Sensor Arrays</span>.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700 text-left">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Infrastructure</p>
              <p className="text-lg font-black text-white leading-none">5 ZONES</p>
              <p className="text-[10px] text-slate-500 mt-1">Strategic Conservation Hubs</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700 text-left">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Asset Depth</p>
              <p className="text-lg font-black text-white leading-none">12 NODES</p>
              <p className="text-[10px] text-slate-500 mt-1">Granular Biological Endpoints</p>
            </div>
          </div>

          <button 
            onClick={onEnter}
            className="w-full group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-emerald-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-950"
          >
            <span className="flex items-center gap-2 uppercase tracking-widest text-sm">
              Visit Monitoring Console
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
