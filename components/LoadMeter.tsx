
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface LoadMeterProps {
  currentLoad: number;
  maxCapacity: number;
}

const LoadMeter: React.FC<LoadMeterProps> = ({ currentLoad, maxCapacity }) => {
  const percentage = (currentLoad / maxCapacity) * 100;
  
  const data = [
    { value: percentage },
    { value: 100 - percentage },
  ];

  const getColor = (percent: number) => {
    if (percent > 90) return '#ef4444'; // rose-500
    if (percent > 70) return '#f59e0b'; // amber-500
    return '#10b981'; // emerald-500
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 flex flex-col items-center justify-center h-full relative overflow-hidden group shadow-xl shadow-slate-200/50 dark:shadow-none transition-all hover:border-emerald-500/50">
      <div className="absolute top-8 left-8">
        <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Load Meter</h3>
      </div>
      
      <div className="w-full h-64 mt-8 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={80}
              outerRadius={110}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
            >
              <Cell fill={getColor(percentage)} />
              <Cell fill={percentage > 0 ? '#1e293b' : '#334155'} fillOpacity={0.1} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute inset-x-0 bottom-4 flex flex-col items-center">
          <span className="text-5xl font-black text-slate-800 dark:text-white tracking-tighter">
            {Math.round(percentage)}%
          </span>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">
            System Utilization
          </span>
        </div>
      </div>

      <div className="w-full grid grid-cols-2 gap-8 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
        <div className="text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current</p>
          <p className="text-lg font-black text-emerald-500">{currentLoad} <span className="text-xs opacity-50">MW</span></p>
        </div>
        <div className="text-center border-l border-slate-100 dark:border-slate-800">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capacity</p>
          <p className="text-lg font-black text-slate-700 dark:text-slate-300">{maxCapacity} <span className="text-xs opacity-50">MW</span></p>
        </div>
      </div>
    </div>
  );
};

export default LoadMeter;
