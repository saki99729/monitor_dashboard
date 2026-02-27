
import React, { useState, useMemo } from 'react';
import { Factory } from '../types';

interface DistrictSelectorProps {
  districts: Factory[];
  onSelect: (id: string) => void;
}

const DistrictSelector: React.FC<DistrictSelectorProps> = ({ districts, onSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDistricts = useMemo(() => {
    return districts.filter(d => 
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [districts, searchQuery]);

  return (
    <div className="h-full flex flex-col p-4 lg:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-800 dark:text-white">
            Regional District Selection
          </h2>
          <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mt-2">
            Select a localized monitoring zone to explore departmental telemetry
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="FILTER DISTRICTS..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 pb-10">
        {filteredDistricts.length > 0 ? (
          filteredDistricts.map((district) => (
            <button
              key={district.id}
              onClick={() => onSelect(district.id)}
              className="group relative flex flex-col text-left transition-all duration-500 hover:-translate-y-1"
            >
              <div className="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2rem] p-6 h-full flex flex-col shadow-sm hover:shadow-2xl hover:border-emerald-500/30 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl group-hover:bg-emerald-500/10 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${district.status === 'nominal' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {district.status}
                  </div>
                </div>

                <h3 className="text-lg font-black text-slate-800 dark:text-white mb-1 group-hover:text-emerald-500 transition-colors truncate">
                  {district.name}
                </h3>
                <p className="text-[10px] text-slate-500 font-mono mb-6">{district.id}</p>

                <div className="mt-auto grid grid-cols-2 gap-3">
                  <div className="p-2 bg-slate-50/50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Depts</p>
                    <p className="text-sm font-black text-slate-800 dark:text-white">
                      {district.divisions.reduce((acc, div) => acc + div.branches.length, 0)}
                    </p>
                  </div>
                  <div className="p-2 bg-slate-50/50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Health</p>
                    <p className="text-sm font-black text-emerald-500">94%</p>
                  </div>
                </div>
              </div>
            </button>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <p className="text-slate-500 font-black uppercase tracking-[0.3em]">No districts match your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DistrictSelector;
