
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const getMonthlyData = (month: string, year: string) => {
  const days = 30;
  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    usage: 12 + Math.random() * 12,
  }));
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const YEARS = ['2023', '2024', '2025'];

const DailyBarChart: React.FC = () => {
  const [month, setMonth] = useState('October');
  const [year, setYear] = useState('2023');
  const monthlyData = getMonthlyData(month, year);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 h-full flex flex-col shadow-xl shadow-slate-200/50 dark:shadow-none group transition-all hover:border-amber-500/50">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-none">Energy Showing Bar Chart</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-2">Historical Accumulation Profile (MWh)</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="bg-transparent text-[10px] font-black text-slate-500 px-3 py-1 outline-none cursor-pointer hover:text-amber-500 transition-colors">
            {MONTHS.map(m => <option key={m} value={m} className="bg-white dark:bg-slate-900">{m.substring(0, 3)}</option>)}
          </select>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-800"></div>
          <select value={year} onChange={(e) => setYear(e.target.value)} className="bg-transparent text-[10px] font-black text-slate-500 px-3 py-1 outline-none cursor-pointer hover:text-amber-500 transition-colors">
            {YEARS.map(y => <option key={y} value={y} className="bg-white dark:bg-slate-900">{y}</option>)}
          </select>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} strokeOpacity={0.05} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9}} interval={2} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
            <Tooltip 
              cursor={{ fill: 'rgba(245, 158, 11, 0.05)' }}
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', color: '#fff' }}
              itemStyle={{ color: '#f59e0b', fontWeight: 'bold' }}
              labelFormatter={(label) => `${month} ${label}, ${year}`}
            />
            <Bar dataKey="usage" radius={[6, 6, 0, 0]}>
              {monthlyData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.usage > 18 ? '#f59e0b' : '#3b82f6'} 
                  fillOpacity={0.8}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DailyBarChart;
