
import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Legend, ReferenceLine 
} from 'recharts';

interface ChartDetailModalProps {
  type: 'live' | 'monthly' | 'comparison';
  onClose: () => void;
  initialContext?: { month: string; year: string };
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const YEARS = ['2023', '2024', '2025'];

const ChartDetailModal: React.FC<ChartDetailModalProps> = ({ type, onClose, initialContext }) => {
  const isLive = type === 'live';
  const isComparison = type === 'comparison';
  
  // State for range selection in monthly view
  const [rangeStart, setRangeStart] = useState('2023-10-01');
  const [rangeEnd, setRangeEnd] = useState('2023-10-31');

  // State for multi-month comparison
  const [compMonthA, setCompMonthA] = useState(initialContext?.month || 'October');
  const [compYearA, setCompYearA] = useState(initialContext?.year || '2023');
  const [compMonthB, setCompMonthB] = useState('September');
  const [compYearB, setCompYearB] = useState('2023');

  // Larger datasets for the expanded view
  const liveData = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    time: `${60 - i}s ago`,
    power: 720 + Math.random() * 60,
    voltage: 13.5 + Math.random() * 0.5,
  })), []);

  const monthlyData = useMemo(() => {
    // Determine days between range
    const start = new Date(rangeStart);
    const end = new Date(rangeEnd);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    const count = Math.min(Math.max(diffDays, 1), 60); // Cap at 60 for visualization

    return Array.from({ length: count }, (_, i) => {
      const current = new Date(start);
      current.setDate(start.getDate() + i);
      return {
        date: current.toISOString().split('T')[0],
        energy: 12 + Math.random() * 8,
        peak: 18 + Math.random() * 4,
        renewable: 5 + Math.random() * 5,
      };
    });
  }, [rangeStart, rangeEnd]);

  const comparisonData = useMemo(() => {
    return Array.from({ length: 31 }, (_, i) => ({
      day: i + 1,
      monthA: 180 + Math.random() * 70,
      monthB: 170 + Math.random() * 60,
    }));
  }, [compMonthA, compYearA, compMonthB, compYearB]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-900 w-full max-w-6xl h-full max-h-[95vh] rounded-3xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between bg-slate-900/50 sticky top-0 z-10 gap-4">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-rose-500 animate-pulse' : isComparison ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
              <h2 className="text-xl font-bold text-white uppercase tracking-tight">
                {isLive ? 'Granular Power Telemetry' : isComparison ? 'Historical Energy Comparison' : 'Advanced Generation Analysis'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">
              {isLive ? '60-Second High-Frequency Observation Window' : isComparison ? 'Juxtaposition of Two Distinct Billing Cycles' : `Load Patterns for ${monthlyData.length} Day Interval`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {type === 'monthly' && (
              <div className="flex items-center bg-slate-950 border border-slate-700 rounded-2xl p-2 gap-3 shadow-inner">
                <div className="flex flex-col px-2">
                  <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Start Date</label>
                  <input 
                    type="date" 
                    value={rangeStart}
                    onChange={(e) => setRangeStart(e.target.value)}
                    className="bg-transparent text-xs font-bold text-white outline-none"
                  />
                </div>
                <div className="w-[1px] h-8 bg-slate-800"></div>
                <div className="flex flex-col px-2">
                  <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">End Date</label>
                  <input 
                    type="date" 
                    value={rangeEnd}
                    onChange={(e) => setRangeEnd(e.target.value)}
                    className="bg-transparent text-xs font-bold text-white outline-none"
                  />
                </div>
              </div>
            )}

            {isComparison && (
              <div className="flex items-center gap-4">
                 <div className="flex items-center bg-slate-950 border border-emerald-500/30 rounded-2xl p-2 gap-2 shadow-inner">
                    <select value={compMonthA} onChange={e => setCompMonthA(e.target.value)} className="bg-transparent text-xs font-bold text-emerald-400 outline-none">
                      {MONTHS.map(m => <option key={m} value={m} className="bg-slate-900">{m}</option>)}
                    </select>
                    <select value={compYearA} onChange={e => setCompYearA(e.target.value)} className="bg-transparent text-xs font-bold text-emerald-400 outline-none">
                      {YEARS.map(y => <option key={y} value={y} className="bg-slate-900">{y}</option>)}
                    </select>
                 </div>
                 <div className="text-slate-500 font-black text-xs uppercase">VS</div>
                 <div className="flex items-center bg-slate-950 border border-slate-700 rounded-2xl p-2 gap-2 shadow-inner">
                    <select value={compMonthB} onChange={e => setCompMonthB(e.target.value)} className="bg-transparent text-xs font-bold text-slate-400 outline-none">
                      {MONTHS.map(m => <option key={m} value={m} className="bg-slate-900">{m}</option>)}
                    </select>
                    <select value={compYearB} onChange={e => setCompYearB(e.target.value)} className="bg-transparent text-xs font-bold text-slate-400 outline-none">
                      {YEARS.map(y => <option key={y} value={y} className="bg-slate-900">{y}</option>)}
                    </select>
                 </div>
              </div>
            )}

            <button 
              onClick={onClose}
              className="p-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-slate-400 hover:text-white transition-all active:scale-95 border border-slate-700/50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 custom-scrollbar">
          {/* Main Chart Container */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 h-[450px] shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
             </div>

            <ResponsiveContainer width="100%" height="100%">
              {isLive ? (
                <AreaChart data={liveData}>
                  <defs>
                    <linearGradient id="colorPowerDetailed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} interval={9} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                  <Area type="monotone" dataKey="power" stroke="#06b6d4" fillOpacity={1} fill="url(#colorPowerDetailed)" strokeWidth={3} name="Total Load (MW)" />
                  <ReferenceLine y={780} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Critical Threshold', position: 'right', fill: '#ef4444', fontSize: 10 }} />
                </AreaChart>
              ) : isComparison ? (
                <AreaChart data={comparisonData}>
                  <defs>
                    <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Area type="monotone" dataKey="monthA" name={`${compMonthA} ${compYearA}`} stroke="#10b981" fill="url(#colorA)" strokeWidth={3} />
                  <Area type="monotone" dataKey="monthB" name={`${compMonthB} ${compYearB}`} stroke="#6366f1" fill="url(#colorB)" strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              ) : (
                <BarChart data={monthlyData} margin={{bottom: 20}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} angle={-45} textAnchor="end" height={60} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                  <Tooltip 
                    cursor={{fill: '#1e293b'}}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                  />
                  <Legend iconType="circle" verticalAlign="top" height={36}/>
                  <Bar dataKey="energy" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Consumption (MWh)" />
                  <Bar dataKey="renewable" fill="#10b981" radius={[4, 4, 0, 0]} name="Renewable (MWh)" />
                  <Bar dataKey="peak" fill="#ef4444" radius={[4, 4, 0, 0]} name="Peak Demand (MW)" />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Primary Avg Energy', val: isComparison ? '214.2 MWh' : isLive ? '742.4 MW' : `${(monthlyData.reduce((acc, d) => acc + d.energy, 0) / monthlyData.length || 0).toFixed(1)} MWh`, color: 'text-slate-200' },
              { label: 'Secondary Avg Energy', val: isComparison ? '202.8 MWh' : isLive ? '784.1 MW' : `${Math.max(...monthlyData.map(d => d.peak), 0).toFixed(1)} MW`, color: 'text-rose-400' },
              { label: 'Deviation Factor', val: isComparison ? '+5.4%' : isLive ? '1.4%' : '3.2%', color: 'text-amber-400' },
              { label: 'Confidence Score', val: '100%', color: 'text-emerald-400' },
            ].map((stat, i) => (
              <div key={i} className="bg-slate-800/40 p-5 rounded-3xl border border-slate-700/50 flex flex-col justify-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className={`text-2xl font-black ${stat.color}`}>{stat.val}</p>
              </div>
            ))}
          </div>

          {/* Detailed Data Log */}
          <div className="bg-slate-800/20 border border-slate-800 rounded-3xl overflow-hidden shadow-sm">
             <div className="p-5 bg-slate-800/40 border-b border-slate-700 flex justify-between items-center">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                         <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                   </div>
                   <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Time-Series Audit Log</h3>
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Snapshot Capacity: {isLive ? liveData.length : isComparison ? comparisonData.length : monthlyData.length} records</span>
             </div>
             <div className="max-h-80 overflow-y-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-slate-900 z-10 shadow-sm">
                    <tr>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Interval ID</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Load Value</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Auxiliary Output</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {(isLive ? liveData : isComparison ? comparisonData : monthlyData).map((row, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-cyan-500">
                        <td className="p-4 text-xs font-mono text-slate-400">{isLive ? (row as any).time : isComparison ? `Day ${(row as any).day}` : (row as any).date}</td>
                        <td className="p-4 text-xs font-bold text-cyan-400">
                           {isLive ? (row as any).power.toFixed(2) : isComparison ? (row as any).monthA.toFixed(2) : (row as any).energy.toFixed(2)} 
                           {isLive ? ' MW' : ' MWh'}
                        </td>
                        <td className="p-4 text-xs text-slate-400 font-medium">
                           {isLive ? (row as any).voltage.toFixed(2) + ' kV' : isComparison ? (row as any).monthB.toFixed(2) + ' MWh (Ref)' : (row as any).peak.toFixed(2) + ' MW Peak'}
                        </td>
                        <td className="p-4">
                           <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Verified</span>
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_4px_#10b981]"></div>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/80 flex flex-col sm:flex-row gap-6 items-center justify-between">
           <div className="flex items-center gap-4 text-slate-500">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-[10px] uppercase font-bold tracking-widest">Scada Hub Link: Optimized</p>
           </div>
           <div className="flex gap-4">
             <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-2xl border border-slate-700 transition-all active:scale-95 uppercase tracking-widest">
               Print Audit
             </button>
             <button className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-2xl shadow-xl shadow-cyan-900/20 transition-all active:scale-95 uppercase tracking-widest border border-cyan-400/20">
               Generate CSV Report
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ChartDetailModal;
