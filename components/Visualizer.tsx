
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', load: 450, frequency: 60.02, temp: 45 },
  { time: '04:00', load: 380, frequency: 60.05, temp: 42 },
  { time: '08:00', load: 720, frequency: 59.98, temp: 55 },
  { time: '12:00', load: 890, frequency: 59.92, temp: 68 },
  { time: '16:00', load: 950, frequency: 59.85, temp: 72 },
  { time: '20:00', load: 820, frequency: 59.95, temp: 62 },
  { time: '23:59', load: 550, frequency: 60.01, temp: 48 },
];

const Visualizer: React.FC = () => {
  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold">Grid Load Profile (24h)</h3>
        <div className="flex gap-4 text-[10px] font-semibold uppercase tracking-widest">
          <div className="flex items-center gap-1.5 text-cyan-400">
            <div className="w-2 h-2 rounded-full bg-cyan-400"></div> Active Load (MW)
          </div>
          <div className="flex items-center gap-1.5 text-yellow-400">
            <div className="w-2 h-2 rounded-full bg-yellow-400"></div> Grid Frequency (Hz)
          </div>
        </div>
      </div>
      <div className="flex-1 w-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorFreq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#facc15" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              itemStyle={{ fontSize: '12px', color: '#f8fafc' }}
            />
            <Area type="monotone" dataKey="load" stroke="#22d3ee" fillOpacity={1} fill="url(#colorLoad)" strokeWidth={2} />
            <Area type="monotone" dataKey="frequency" stroke="#facc15" fillOpacity={1} fill="url(#colorFreq)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Visualizer;
