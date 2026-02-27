
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ComparisonChartProps {
  onViewMore?: () => void;
}

// Generate simulated data for 30 days comparing current and previous month
const generateComparisonData = () => {
  return Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    // Current month has a slightly higher average and some volatility
    const current = 180 + Math.random() * 60 + (i > 15 ? 40 : 0);
    // Previous month as a baseline
    const previous = 170 + Math.random() * 50 + (i > 10 && i < 20 ? 30 : 0);
    
    return {
      day,
      current: parseFloat(current.toFixed(2)),
      previous: parseFloat(previous.toFixed(2)),
    };
  });
};

const ComparisonChart: React.FC<ComparisonChartProps> = ({ onViewMore }) => {
  const data = useMemo(() => generateComparisonData(), []);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 flex flex-col h-full group transition-all hover:border-emerald-500/50 shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-none">Energy Comparison</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-2">Month-over-Month Performance (MWh)</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <button 
              onClick={onViewMore}
              className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-emerald-500 rounded-xl transition-all active:scale-95"
              title="Compare Any Month"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>
        </div>
      </div>
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPrevious" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} strokeOpacity={0.05} />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#94a3b8', fontSize: 9}}
              interval={4}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#94a3b8', fontSize: 10}} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', color: '#fff' }}
              itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
              labelStyle={{ color: '#94a3b8', fontSize: '10px', marginBottom: '4px' }}
              labelFormatter={(value) => `Day ${value}`}
            />
            <Legend verticalAlign="top" align="right" height={36} iconType="circle" wrapperStyle={{ fontSize: '9px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', paddingBottom: '20px' }} />
            <Area 
              type="monotone" 
              dataKey="current" 
              name="Current" 
              stroke="#10b981" 
              strokeWidth={4}
              fill="url(#colorCurrent)" 
            />
            <Area 
              type="monotone" 
              dataKey="previous" 
              name="Previous" 
              stroke="#94a3b8" 
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="url(#colorPrevious)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
         <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Average</span>
            <span className="text-lg font-black text-emerald-500">224.2 <span className="text-xs opacity-50">MWh</span></span>
         </div>
         <div className="flex flex-col text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Delta Variance</span>
            <span className="text-lg font-black text-slate-700 dark:text-slate-300">+4.2% <span className="text-xs opacity-50">Growth</span></span>
         </div>
      </div>
    </div>
  );
};

export default ComparisonChart;
