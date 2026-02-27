
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const generatePoint = (time: string, base: number) => ({
  time,
  energy: base + (Math.random() * 40 - 20),
});

interface LivePowerChartProps {
  onViewMore?: () => void;
}

const LivePowerChart: React.FC<LivePowerChartProps> = ({ onViewMore }) => {
  const [data, setData] = useState(() => {
    const initial = [];
    for (let i = 30; i >= 0; i--) {
      initial.push(generatePoint(`${i}s ago`, 745));
    }
    return initial.reverse();
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        return [...prev.slice(1), generatePoint(nextTime, 745)];
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 h-full flex flex-col shadow-xl shadow-slate-200/50 dark:shadow-none group transition-all hover:border-cyan-500/50">
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 border border-cyan-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-none">Energy Consumption Chart</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-2">Real-Time Infrastructure Load Analytics</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 bg-cyan-500/10 text-cyan-500 text-[10px] font-black rounded-lg border border-cyan-500/20 animate-pulse">
            LIVE FEED
          </div>
          <button 
            onClick={onViewMore}
            className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-cyan-500 rounded-xl transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[250px] relative">
        <div className="absolute top-0 right-0 z-10 text-right">
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Current Draw</span>
           <span className="text-3xl font-black text-cyan-500 tabular-nums">
             {data[data.length - 1].energy.toFixed(1)} <span className="text-sm font-bold opacity-50">MW</span>
           </span>
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} strokeOpacity={0.05} />
            <XAxis dataKey="time" hide />
            <YAxis domain={['dataMin - 50', 'dataMax + 50']} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', color: '#fff' }}
              itemStyle={{ color: '#06b6d4', fontWeight: 'bold' }}
              labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
            />
            <ReferenceLine y={850} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'THROTTLE', position: 'right', fill: '#ef4444', fontSize: 10, fontWeight: 'bold' }} />
            <Area 
              type="monotone" 
              dataKey="energy" 
              stroke="#06b6d4" 
              strokeWidth={4} 
              fill="url(#energyGradient)" 
              isAnimationActive={false}
              animationDuration={0}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LivePowerChart;
