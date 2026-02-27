
import React, { useState, useMemo, useEffect } from 'react';
import { Factory, Branch, DivisionType } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BranchSliderProps {
  factory: Factory;
  initialBranchId?: string | null;
  onBack: () => void;
}

// Simulated historical data generator for temporal scrubbing
const generateHistoricalData = (branchId: string, day: number) => {
  const seed = branchId.length + day;
  return {
    power: 200 + (Math.sin(day * 0.5) * 50) + (seed % 10),
    load: 70 + (Math.cos(day * 0.3) * 20),
    health: 85 + (Math.sin(day * 0.2) * 10),
    temp: 22 + (Math.sin(day * 0.1) * 5)
  };
};

const BranchSlider: React.FC<BranchSliderProps> = ({ factory, initialBranchId, onBack }) => {
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(initialBranchId || null);
  const [timeStep, setTimeStep] = useState(0); // 0 is real-time, up to 30 days
  const [branchSearchQuery, setBranchSearchQuery] = useState('');
  
  const allBranches = useMemo(() => {
    return factory.divisions.flatMap(div => 
      div.branches.map(br => ({ ...br, divisionType: div.type }))
    );
  }, [factory]);

  const filteredBranches = useMemo(() => {
    return allBranches.filter(br => 
      br.name.toLowerCase().includes(branchSearchQuery.toLowerCase()) ||
      br.id.toLowerCase().includes(branchSearchQuery.toLowerCase())
    );
  }, [allBranches, branchSearchQuery]);

  useEffect(() => {
    if (!selectedBranchId && filteredBranches.length > 0) {
      setSelectedBranchId(filteredBranches[0].id);
    }
  }, [filteredBranches, selectedBranchId]);

  const activeBranch = allBranches.find(b => b.id === selectedBranchId) || allBranches[0];
  
  const temporalData = useMemo(() => {
    if (!activeBranch) return null;
    return generateHistoricalData(activeBranch.id, timeStep);
  }, [activeBranch, timeStep]);

  const getThemeColors = (type: DivisionType) => {
    switch (type) {
      case 'Flora': return { accent: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', glow: 'shadow-emerald-500/20', solid: 'bg-emerald-500' };
      case 'Fauna': return { accent: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', glow: 'shadow-amber-500/20', solid: 'bg-amber-500' };
      case 'Climate': return { accent: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', glow: 'shadow-blue-500/20', solid: 'bg-blue-500' };
      default: return { accent: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20', glow: 'shadow-slate-500/20', solid: 'bg-slate-500' };
    }
  };

  const theme = getThemeColors(activeBranch?.divisionType as DivisionType);

  const miniChartData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      h: `${i*2}:00`,
      val: (temporalData?.power || 200) + (Math.random() * 20 - 10)
    }));
  }, [temporalData]);

  if (!activeBranch) return null;

  return (
    <div className="h-full flex flex-col gap-6 p-2 lg:p-4 animate-in fade-in duration-700">
      
      {/* 1. TOP NAV / BREADCRUMB */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 hover:text-emerald-500 hover:border-emerald-500/30 transition-all group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h3 className="text-xl font-black text-slate-800 dark:text-white leading-none">{factory.name}</h3>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">District Explorer • Departments</p>
          </div>
        </div>

        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="FILTER BRANCHES..."
            value={branchSearchQuery}
            onChange={(e) => setBranchSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 outline-none transition-all"
          />
        </div>
      </div>

      {/* 2. DEPARTMENT SELECTOR FILMSTRIP */}
      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar snap-x">
        {filteredBranches.length > 0 ? (
          filteredBranches.map((br) => {
            const brTheme = getThemeColors(br.divisionType as DivisionType);
            const isActive = br.id === selectedBranchId;
            return (
              <button
                key={br.id}
                onClick={() => setSelectedBranchId(br.id)}
                className={`flex-shrink-0 snap-start group relative w-64 p-4 rounded-2xl border-2 transition-all duration-300 ${
                  isActive 
                    ? `${brTheme.border} bg-white dark:bg-slate-900 shadow-xl ${brTheme.glow} scale-100` 
                    : 'border-transparent bg-slate-100 dark:bg-slate-800/40 opacity-60 hover:opacity-100 scale-95'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[9px] font-black uppercase tracking-widest ${brTheme.accent}`}>
                    {br.divisionType}
                  </span>
                  <div className={`w-2 h-2 rounded-full ${br.status === 'nominal' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                </div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white truncate">{br.name}</h4>
                <p className="text-[10px] text-slate-500 font-mono mt-1">{br.id}</p>
                {isActive && (
                  <div className={`absolute bottom-0 left-0 right-0 h-1 ${brTheme.solid} rounded-b-xl`}></div>
                )}
              </button>
            );
          })
        ) : (
          <div className="w-full py-4 text-center">
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">No branches match your filter</p>
          </div>
        )}
      </div>

      {/* 3. MAIN DATA DECK */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 flex-1 flex flex-col shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-4xl font-black tracking-tighter text-slate-800 dark:text-white">
                  {activeBranch.name}
                </h2>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Temporal Analysis:</span>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${theme.bg} ${theme.accent}`}>
                    {timeStep === 0 ? 'REAL-TIME' : `${timeStep} Days Ago`}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Stability Index</p>
                <p className={`text-4xl font-black ${temporalData?.health! > 80 ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {temporalData?.health.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="flex-1 min-h-[250px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={miniChartData}>
                  <defs>
                    <linearGradient id="branchGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={theme.accent.split('-')[1] === 'emerald' ? '#10b981' : theme.accent.split('-')[1] === 'amber' ? '#f59e0b' : '#3b82f6'} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} strokeOpacity={0.1} />
                  <XAxis dataKey="h" hide />
                  <YAxis hide domain={['dataMin - 50', 'dataMax + 50']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', fontSize: '10px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="val" 
                    stroke={theme.accent.split('-')[1] === 'emerald' ? '#10b981' : theme.accent.split('-')[1] === 'amber' ? '#f59e0b' : '#3b82f6'} 
                    strokeWidth={4} 
                    fill="url(#branchGradient)" 
                    animationDuration={1000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-8 border-t border-slate-100 dark:border-slate-800 pt-8">
               <div>
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Vital Power</p>
                 <p className="text-2xl font-black text-slate-800 dark:text-white">{temporalData?.power.toFixed(1)} <span className="text-xs font-normal opacity-50">MW</span></p>
               </div>
               <div>
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Local Load</p>
                 <p className="text-2xl font-black text-slate-800 dark:text-white">{temporalData?.load.toFixed(1)} <span className="text-xs font-normal opacity-50">%</span></p>
               </div>
               <div>
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Environmental</p>
                 <p className="text-2xl font-black text-slate-800 dark:text-white">{temporalData?.temp.toFixed(1)} <span className="text-xs font-normal opacity-50">°C</span></p>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-6 flex-1 overflow-y-auto custom-scrollbar">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Unit Breakdown</h3>
            <div className="space-y-4">
              {activeBranch.sections.map((section) => (
                <div key={section.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/50 group hover:border-emerald-500/30 transition-all">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{section.name}</span>
                    <div className={`w-1.5 h-1.5 rounded-full ${section.status === 'nominal' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {section.subsections.slice(0, 2).map((sub) => (
                      <div key={sub.id} className="bg-white dark:bg-slate-900/50 p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                        <p className="text-[8px] font-bold text-slate-500 uppercase truncate">{sub.name}</p>
                        <p className="text-xs font-black text-slate-800 dark:text-white">{sub.value}{sub.unit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. TEMPORAL SCRUBBER SLIDER */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Chronological Scrubber</span>
          </div>
          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
            {timeStep === 0 ? 'LIVE MONITORING' : `${timeStep} DAYS RETROSPECTIVE`}
          </span>
        </div>
        
        <div className="relative h-12 flex items-center px-2">
          <div className="absolute inset-x-2 h-1.5 bg-slate-800 rounded-full overflow-hidden">
             <div 
               className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300" 
               style={{ width: `${(timeStep / 30) * 100}%` }}
             />
          </div>
          <input 
            type="range" min="0" max="30" step="1" value={timeStep}
            onChange={(e) => setTimeStep(parseInt(e.target.value))}
            className="absolute inset-x-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="absolute pointer-events-none transition-all duration-75"
            style={{ left: `calc(${(timeStep / 30) * 100}% - 12px)` }}
          >
            <div className="w-6 h-6 bg-white rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)] border-4 border-emerald-500 flex items-center justify-center">
              <div className="w-1 h-1 bg-emerald-500 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchSlider;
