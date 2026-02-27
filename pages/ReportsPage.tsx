
import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';

type ReportType = 'daily' | 'monthly' | 'section';

const COLORS = ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#6366f1'];

const DAILY_DATA = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  consumption: 300 + Math.random() * 200,
  peak: 450 + Math.random() * 100,
}));

const MONTHLY_DATA = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  consumption: 8000 + Math.random() * 3000,
  renewable: 2000 + Math.random() * 1000,
}));

const SECTION_DATA = [
  { name: 'Central Command', value: 450, color: '#06b6d4' },
  { name: 'West Industrial', value: 320, color: '#10b981' },
  { name: 'North Residential', value: 210, color: '#f59e0b' },
  { name: 'East Port Logistics', value: 280, color: '#ef4444' },
  { name: 'South Solar Farm', value: 190, color: '#6366f1' },
];

const ReportsPage: React.FC = () => {
  const [reportType, setReportType] = useState<ReportType>('daily');

  const handleExportCSV = () => {
    let headers: string[] = [];
    let rows: any[] = [];
    let fileName = `voltmaster_report_${reportType}_${new Date().toISOString().split('T')[0]}.csv`;

    if (reportType === 'daily') {
      headers = ['Time', 'Consumption_MW', 'Peak_MW'];
      rows = DAILY_DATA.map(d => [d.time, d.consumption.toFixed(2), d.peak.toFixed(2)]);
    } else if (reportType === 'monthly') {
      headers = ['Day', 'Consumption_MWh', 'Renewable_MWh'];
      rows = MONTHLY_DATA.map(d => [d.day, d.consumption.toFixed(2), d.renewable.toFixed(2)]);
    } else {
      headers = ['Section_Name', 'Value_MW'];
      rows = SECTION_DATA.map(d => [d.name, d.value]);
    }

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderSummaryCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total Consumption</p>
        <p className="text-xl font-black text-white">12,482 <span className="text-xs font-normal text-slate-400">MWh</span></p>
      </div>
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Peak Demand</p>
        <p className="text-xl font-black text-rose-400">942 <span className="text-xs font-normal text-slate-400">MW</span></p>
      </div>
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Grid Efficiency</p>
        <p className="text-xl font-black text-emerald-400">98.2 <span className="text-xs font-normal text-slate-400">%</span></p>
      </div>
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Estimated Cost</p>
        <p className="text-xl font-black text-cyan-400">$1.2M <span className="text-xs font-normal text-slate-400">USD</span></p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold">Energy Load Analytics</h2>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Historical Performance & Distribution Reports</p>
          </div>
        </div>

        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 self-start">
          <button
            onClick={() => setReportType('daily')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-widest ${reportType === 'daily' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Daily
          </button>
          <button
            onClick={() => setReportType('monthly')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-widest ${reportType === 'monthly' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setReportType('section')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-widest ${reportType === 'section' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            By Section
          </button>
        </div>
      </div>

      {renderSummaryCards()}

      {/* Main Chart Section */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold">
            {reportType === 'daily' ? 'Hourly Load Distribution' :
              reportType === 'monthly' ? '30-Day Cumulative Generation' :
                'Sectional Energy Breakdown'}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Export as:</span>
            <button
              onClick={handleExportCSV}
              className="text-[10px] font-bold text-cyan-400 hover:underline"
            >
              CSV
            </button>
            <button className="text-[10px] font-bold text-cyan-400 hover:underline opacity-50 cursor-not-allowed">PDF</button>
          </div>
        </div>

        <div className="h-[400px] w-full">
          {reportType === 'daily' && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DAILY_DATA}>
                <defs>
                  <linearGradient id="reportDaily" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="consumption" stroke="#06b6d4" fillOpacity={1} fill="url(#reportDaily)" strokeWidth={3} />
                <Line type="monotone" dataKey="peak" stroke="#ef4444" strokeDasharray="5 5" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          )}

          {reportType === 'monthly' && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} />
                <Tooltip
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="consumption" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Total Load" />
                <Bar dataKey="renewable" fill="#10b981" radius={[4, 4, 0, 0]} name="Renewable Input" />
              </BarChart>
            </ResponsiveContainer>
          )}

          {reportType === 'section' && (
            <div className="flex flex-col md:flex-row items-center h-full">
              <div className="flex-1 w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={SECTION_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={140}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {SECTION_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-4 px-8">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Consumption by Hub</h4>
                {SECTION_DATA.map((section, idx) => (
                  <div key={idx} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: section.color }}></div>
                      <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{section.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-white">{section.value} MW</span>
                      <p className="text-[10px] text-slate-500 font-mono">{((section.value / 1450) * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Data Table Preview */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/80">
          <h4 className="text-xs font-black uppercase tracking-widest text-slate-300">Raw Data Log</h4>
          <span className="text-[10px] text-slate-500">Showing last 10 entries</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950/50">
              <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Timestamp</th>
              <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Value</th>
              <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Deviation</th>
              <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {[1, 2, 3, 4, 5].map((row) => (
              <tr key={row} className="hover:bg-white/5 transition-colors">
                <td className="p-4 text-xs font-mono text-slate-300">2023-10-{row < 10 ? `0${row}` : row} 12:00:00</td>
                <td className="p-4 text-xs font-bold text-cyan-400">{(740 + Math.random() * 20).toFixed(2)} MW</td>
                <td className="p-4 text-xs text-slate-400">+0.{Math.floor(Math.random() * 9)}%</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Nominal</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsPage;
