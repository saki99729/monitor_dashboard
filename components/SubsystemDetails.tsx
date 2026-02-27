
import React from 'react';
import { SubsystemAsset } from '../types';

const assets: SubsystemAsset[] = [
  {
    id: 'SOIL-S1-A',
    name: 'Soil Health Probe Array',
    category: 'Flora Monitoring',
    metrics: [
      { label: 'Moisture Level', value: '78%', status: 'nominal' },
      { label: 'Nitrogen Content', value: '45 ppm', status: 'nominal' },
      { label: 'Potassium Level', value: '12 ppm', status: 'warning' },
      { label: 'Soil Temperature', value: '18.4°C', status: 'nominal' },
      { label: 'Compaction Index', value: '14 PSI', status: 'nominal' },
    ]
  },
  {
    id: 'WTR-M2-C',
    name: 'Water Filtration Unit',
    category: 'Hydrology',
    metrics: [
      { label: 'Purity Level', value: '96.4%', status: 'nominal' },
      { label: 'pH Balance', value: '7.1', status: 'nominal' },
      { label: 'Turbidity', value: '2.4 NTU', status: 'nominal' },
      { label: 'Flow Rate', value: '1.2 m³/s', status: 'nominal' },
      { label: 'Dissolved Oxygen', value: '8.2 mg/L', status: 'nominal' },
    ]
  }
];

const SubsystemDetails: React.FC = () => {
  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12V7H5a2 2 0 010-4h14v4" /><path d="M3 5v14a2 2 0 002 2h16v-5" /><path d="M18 12a2 2 0 000 4h4v-4h-4z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold leading-none">Cluster Telemetry</h3>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Granular Biological Diagnostics</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assets.map((asset) => (
          <div key={asset.id} className="bg-slate-900/60 rounded-xl border border-slate-700/50 p-4">
            <div className="flex justify-between items-start mb-3 border-b border-slate-800 pb-2">
              <div>
                <h4 className="text-sm font-bold text-slate-200">{asset.name}</h4>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">{asset.category} • {asset.id}</p>
              </div>
              <span className="text-[8px] font-bold bg-slate-800 px-1.5 py-0.5 rounded text-emerald-400 border border-slate-700">SYNCED</span>
            </div>
            <div className="space-y-2">
              {asset.metrics.map((m, idx) => (
                <div key={idx} className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">{m.label}</span>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono font-bold ${
                      m.status === 'critical' ? 'text-rose-400' : 
                      m.status === 'warning' ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {m.value}
                    </span>
                    <div className={`w-1 h-1 rounded-full ${
                      m.status === 'critical' ? 'bg-rose-500 shadow-[0_0_5px_#f43f5e]' : 
                      m.status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubsystemDetails;
