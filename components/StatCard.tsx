
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon: React.ReactNode;
  color: 'emerald' | 'blue' | 'amber' | 'rose' | 'indigo';
  isOnline?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, trend, icon, color, isOnline = true }) => {
  const colorMap = {
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 border-emerald-500/20',
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-500 border-blue-500/20',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/20',
    rose: 'bg-rose-500/10 text-rose-600 dark:text-rose-500 border-rose-500/20',
    indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-500 border-indigo-500/20',
  };

  return (
    <div className={`p-6 rounded-[2rem] border ${colorMap[color]} bg-white dark:bg-slate-900/40 backdrop-blur-xl shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col justify-between transition-all hover:scale-[1.02] duration-300 relative overflow-hidden ${color === 'emerald' ? 'animate-energy-pulse' : ''}`}>
      {color === 'emerald' && (
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl animate-breathing pointer-events-none"></div>
      )}
      <div className="absolute top-0 right-8">
        <div className={`px-2 py-1 rounded-b-lg text-[8px] font-black uppercase tracking-widest flex items-center gap-1 ${isOnline ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
          <span className={`w-1 h-1 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
          {isOnline ? 'Online' : 'Offline'}
        </div>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 mb-1">{label}</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black tracking-tighter text-slate-800 dark:text-white tabular-nums">{value}</span>
            {unit && <span className="text-xs font-bold text-slate-400">{unit}</span>}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700/50">{icon}</div>
      </div>

      <div className="flex items-center justify-between mt-2">
        {trend !== undefined && (
          <div className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest ${trend >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${trend >= 0 ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
            {trend >= 0 ? '+' : ''}{trend}%
          </div>
        )}
        <div className="h-1 w-12 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className={`h-full ${trend && trend >= 0 ? 'bg-emerald-500' : 'bg-rose-500'} opacity-30`} style={{ width: '60%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
