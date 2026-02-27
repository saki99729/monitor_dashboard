
import React, { useState, useMemo } from 'react';
import { Factory, Branch, DivisionType } from '../types';

interface BranchSelectorProps {
  district: Factory;
  onSelect: (branchId: string) => void;
  onBack: () => void;
}

const BranchSelector: React.FC<BranchSelectorProps> = ({ district, onSelect, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const allBranches = useMemo(() => {
    return district.divisions.flatMap(div => 
      div.branches.map(br => ({ ...br, divisionType: div.type }))
    );
  }, [district]);

  const filteredBranches = useMemo(() => {
    return allBranches.filter(br => 
      br.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      br.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allBranches, searchQuery]);

  const getThemeColors = (type: DivisionType) => {
    switch (type) {
      case 'Flora': return { accent: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: 'text-emerald-500' };
      case 'Fauna': return { accent: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: 'text-amber-500' };
      case 'Climate': return { accent: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: 'text-blue-500' };
      default: return { accent: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20', icon: 'text-slate-500' };
    }
  };

  return (
    <div className="h-full flex flex-col p-4 lg:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 hover:text-emerald-500 hover:border-emerald-500/30 transition-all group shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h2 className="text-3xl font-black tracking-tighter text-slate-800 dark:text-white">
              {district.name} Departments
            </h2>
            <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mt-2">
              Explore specific branches and monitoring stations in this district
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="FILTER BRANCHES..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredBranches.length > 0 ? (
          filteredBranches.map((branch) => {
            const theme = getThemeColors(branch.divisionType as DivisionType);
            return (
              <button
                key={branch.id}
                onClick={() => onSelect(branch.id)}
                className="group relative flex flex-col text-left transition-all duration-500 hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-slate-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem]`} />
                
                <div className="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 h-full flex flex-col shadow-sm group-hover:shadow-2xl group-hover:border-slate-400/30 transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-4 ${theme.bg} rounded-2xl transition-colors`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${theme.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${branch.status === 'nominal' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                      {branch.status}
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${theme.accent}`}>
                      {branch.divisionType} Division
                    </span>
                    <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1 group-hover:text-emerald-500 transition-colors">
                      {branch.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-1">{branch.id}</p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    View Telemetry
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </button>
            );
          })
        ) : (
          <div className="col-span-full py-20 text-center">
            <p className="text-slate-500 font-black uppercase tracking-[0.3em]">No branches match your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BranchSelector;
