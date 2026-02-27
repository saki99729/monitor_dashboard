
import React, { useState } from 'react';
import { Factory, DivisionType, Branch, Section, Subsection } from '../types';

interface ConfigPageProps {
  factories: Factory[];
  onUpdateFactories: (factories: Factory[]) => void;
}

const ConfigPage: React.FC<ConfigPageProps> = ({ factories, onUpdateFactories }) => {
  const [activeTab, setActiveTab] = useState<'factory' | 'branch' | 'hierarchy'>('factory');
  const [newFactory, setNewFactory] = useState({ name: '', id: '' });

  const [branchConfig, setBranchConfig] = useState({
    factoryId: factories[0]?.id || '',
    // Fixed: Updated default division to valid DivisionType
    division: 'Flora' as DivisionType,
    name: '',
    id: ''
  });

  const handleAddFactory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFactory.id || !newFactory.name) return;
    const factory: Factory = {
      id: newFactory.id,
      name: newFactory.name,
      status: 'nominal',
      // Fixed: Updated initial divisions to match 'Flora' | 'Fauna' | 'Climate'
      divisions: [
        { type: 'Flora', branches: [] },
        { type: 'Fauna', branches: [] },
        { type: 'Climate', branches: [] }
      ]
    };
    onUpdateFactories([...factories, factory]);
    setNewFactory({ name: '', id: '' });
  };

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = factories.map(f => {
      if (f.id === branchConfig.factoryId) {
        return {
          ...f,
          divisions: f.divisions.map(d => {
            if (d.type === branchConfig.division) {
              const newBranch: Branch = {
                id: branchConfig.id,
                name: branchConfig.name,
                status: 'nominal',
                sections: []
              };
              return { ...d, branches: [...d.branches, newBranch] };
            }
            return d;
          })
        };
      }
      return f;
    });
    onUpdateFactories(updated);
    setBranchConfig({ ...branchConfig, name: '', id: '' });
  };

  return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto">
      <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 self-start w-fit">
        <button onClick={() => setActiveTab('factory')} className={`px-6 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-widest ${activeTab === 'factory' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}>Add Factory</button>
        <button onClick={() => setActiveTab('branch')} className={`px-6 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-widest ${activeTab === 'branch' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}>Manage Branches</button>
        <button onClick={() => setActiveTab('hierarchy')} className={`px-6 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-widest ${activeTab === 'hierarchy' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}>View Hierarchy</button>
      </div>

      {activeTab === 'factory' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm animate-in fade-in">
          <h3 className="text-xl font-bold mb-6">Provision New Factory Core</h3>
          <form onSubmit={handleAddFactory} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Unique Factory ID</label>
                <input value={newFactory.id} onChange={e => setNewFactory({ ...newFactory, id: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 ring-emerald-500/50 outline-none" placeholder="FAC-XX" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Display Name</label>
                <input value={newFactory.name} onChange={e => setNewFactory({ ...newFactory, name: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 ring-emerald-500/50 outline-none" placeholder="Factory Name" />
              </div>
            </div>
            <button className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl">Initialize Infrastructure</button>
          </form>
        </section>
      )}

      {activeTab === 'branch' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm animate-in fade-in">
          <h3 className="text-xl font-bold mb-6">Deploy New Branch</h3>
          <form onSubmit={handleAddBranch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Target Factory</label>
                <select value={branchConfig.factoryId} onChange={e => setBranchConfig({ ...branchConfig, factoryId: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm outline-none">
                  {factories.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Division Type</label>
                <select value={branchConfig.division} onChange={e => setBranchConfig({ ...branchConfig, division: e.target.value as DivisionType })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm outline-none">
                  {/* Fixed: Updated options to match DivisionType */}
                  <option value="Flora">Flora</option>
                  <option value="Fauna">Fauna</option>
                  <option value="Climate">Climate</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input value={branchConfig.id} onChange={e => setBranchConfig({ ...branchConfig, id: e.target.value })} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm outline-none" placeholder="Branch ID" />
              <input value={branchConfig.name} onChange={e => setBranchConfig({ ...branchConfig, name: e.target.value })} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm outline-none" placeholder="Branch Name" />
            </div>
            <button className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl">Deploy Branch Node</button>
          </form>
        </section>
      )}

      {activeTab === 'hierarchy' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 animate-in fade-in">
          <h3 className="text-xl font-bold text-white mb-6">Ecosystem Tree</h3>
          <div className="space-y-4">
            {factories.map(f => (
              <div key={f.id} className="p-4 border border-slate-800 rounded-2xl bg-slate-950">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="font-bold text-white uppercase tracking-widest">{f.name}</span>
                </div>
                <div className="ml-6 space-y-3">
                  {f.divisions.map(d => (
                    <div key={d.type}>
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{d.type} Division</span>
                      <div className="ml-4 mt-1 border-l border-slate-800 pl-4 space-y-1">
                        {d.branches.map(b => (
                          <div key={b.id} className="text-xs text-slate-400">Branch: {b.name}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfigPage;
