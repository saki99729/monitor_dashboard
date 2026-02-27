
import React, { useState, useMemo } from 'react';
import { Factory, DivisionType, Branch, Section } from '../types';

interface SubstationMapProps {
  factories: Factory[];
  onDrillDown: (factory: string, division: DivisionType | null, branch: string | null) => void;
}

const SubstationMap: React.FC<SubstationMapProps> = ({ factories, onDrillDown }) => {
  const [hoveredNode, setHoveredNode] = useState<{ type: 'factory' | 'branch' | 'section'; id: string; name: string } | null>(null);
  const [activeFactoryId, setActiveFactoryId] = useState<string | null>(factories[0]?.id || null);

  // Map settings
  const SVG_WIDTH = 1000;
  const SVG_HEIGHT = 650;
  const CENTER_X = SVG_WIDTH / 2;
  const CENTER_Y = SVG_HEIGHT / 2;

  // Flattened data for easier SVG mapping
  const mapData = useMemo(() => {
    return factories.map((factory, fIdx) => {
      // Position factories in a horizontal line or arc
      const fX = factories.length === 1 ? CENTER_X : 150 + fIdx * (SVG_WIDTH - 300) / (factories.length - 1);
      const fY = factories.length === 1 ? CENTER_Y - 50 : 200;

      // Extract all branches across all divisions for this factory
      const allBranches = factory.divisions.flatMap(div => 
        div.branches.map(br => ({ ...br, divisionType: div.type }))
      );

      const branchNodes = allBranches.map((branch, bIdx) => {
        // Position branches in an arc below the factory
        const angle = Math.PI * 0.2 + (bIdx * Math.PI * 0.6) / (allBranches.length - 1 || 1);
        const radius = 160;
        const bX = fX + Math.cos(angle) * radius;
        const bY = fY + Math.sin(angle) * radius;

        const sectionNodes = branch.sections.map((section, sIdx) => {
          // Position sections in a smaller arc around the branch
          const sAngle = angle - 0.3 + (sIdx * 0.6) / (branch.sections.length - 1 || 1);
          const sRadius = 60;
          const sX = bX + Math.cos(sAngle) * sRadius;
          const sY = bY + Math.sin(sAngle) * sRadius;

          return { ...section, x: sX, y: sY };
        });

        return { ...branch, x: bX, y: bY, sections: sectionNodes };
      });

      return { ...factory, x: fX, y: fY, branches: branchNodes };
    });
  }, [factories]);

  const getStatusColor = (status: string) => {
    if (status === 'critical') return '#ef4444';
    if (status === 'warning') return '#f59e0b';
    return '#10b981';
  };

  const getDivisionColor = (type?: DivisionType) => {
    // Fixed: Correcting comparisons to match 'Flora' | 'Fauna' | 'Climate' as defined in types.ts
    if (type === 'Flora') return '#10b981';
    if (type === 'Fauna') return '#f59e0b';
    if (type === 'Climate') return '#06b6d4';
    return '#10b981';
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl flex flex-col h-full overflow-hidden shadow-2xl relative transition-colors duration-500">
      <style>{`
        @keyframes dash-move {
          to { stroke-dashoffset: -20; }
        }
        .animate-dash {
          stroke-dasharray: 5, 5;
          animation: dash-move 1s linear infinite;
        }
        .node-pulse {
          animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 0.2; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }
      `}</style>

      {/* Header */}
      <div className="p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex justify-between items-center z-20">
        <div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">Ecosystem Map</h3>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">Hierarchical Asset Distribution</p>
        </div>
        <div className="flex gap-2">
          {['Factory', 'Branch', 'Section'].map((level, i) => (
            <div key={level} className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700">
              <div className={`rounded-full ${i === 0 ? 'w-3 h-3 bg-emerald-500' : i === 1 ? 'w-2 h-2 bg-amber-500' : 'w-1.5 h-1.5 bg-slate-400'}`} />
              <span className="text-[9px] font-black uppercase tracking-tighter text-slate-500 dark:text-slate-400">{level}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
        {/* Connection Lines & Nodes SVG */}
        <svg viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} className="w-full h-full select-none cursor-grab active:cursor-grabbing">
          {/* 1. Connections - Bottom Layer */}
          {mapData.map(factory => (
            <g key={`links-${factory.id}`}>
              {factory.branches.map(branch => (
                <React.Fragment key={`branch-links-${branch.id}`}>
                  {/* Factory to Branch */}
                  <line 
                    x1={factory.x} y1={factory.y} x2={branch.x} y2={branch.y} 
                    stroke={getDivisionColor(branch.divisionType)} 
                    strokeWidth="2" strokeOpacity="0.2" 
                  />
                  {/* Branch to Section */}
                  {branch.sections.map(section => (
                    <line 
                      key={`sec-link-${section.id}`}
                      x1={branch.x} y1={branch.y} x2={section.x} y2={section.y} 
                      stroke={getStatusColor(section.status)} 
                      strokeWidth="1" strokeOpacity="0.1" strokeDasharray="3 3"
                    />
                  ))}
                </React.Fragment>
              ))}
            </g>
          ))}

          {/* 2. Factories - Top Layer */}
          {mapData.map(factory => (
            <g 
              key={factory.id} 
              className="group cursor-pointer"
              onClick={() => onDrillDown(factory.id, null, null)}
              onMouseEnter={() => setHoveredNode({ type: 'factory', id: factory.id, name: factory.name })}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <circle cx={factory.x} cy={factory.y} r="35" fill={getStatusColor(factory.status)} fillOpacity="0.05" className="node-pulse" />
              <circle cx={factory.x} cy={factory.y} r="25" fill={getStatusColor(factory.status)} className="transition-all duration-300 group-hover:r-28" />
              <circle cx={factory.x} cy={factory.y} r="10" fill="white" fillOpacity="0.2" />
              <text x={factory.x} y={factory.y - 40} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-black uppercase tracking-widest">{factory.name}</text>
            </g>
          ))}

          {/* 3. Branches */}
          {mapData.flatMap(f => f.branches).map(branch => (
            <g 
              key={branch.id} 
              className="group cursor-pointer"
              onClick={(e) => { e.stopPropagation(); onDrillDown(activeFactoryId!, branch.divisionType!, branch.id); }}
              onMouseEnter={() => setHoveredNode({ type: 'branch', id: branch.id, name: branch.name })}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <circle cx={branch.x} cy={branch.y} r="18" fill={getDivisionColor(branch.divisionType)} fillOpacity="0.1" />
              <circle cx={branch.x} cy={branch.y} r="12" fill={getDivisionColor(branch.divisionType)} className="transition-all duration-300 group-hover:r-15" />
              <text x={branch.x} y={branch.y + 25} textAnchor="middle" className="fill-slate-500 text-[8px] font-bold uppercase tracking-tight">{branch.name}</text>
            </g>
          ))}

          {/* 4. Sections */}
          {mapData.flatMap(f => f.branches.flatMap(b => b.sections)).map(section => (
            <g 
              key={section.id} 
              onMouseEnter={() => setHoveredNode({ type: 'section', id: section.id, name: section.name })}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <circle cx={section.x} cy={section.y} r="4" fill={getStatusColor(section.status)} className="transition-all hover:r-6" />
            </g>
          ))}
        </svg>

        {/* Hover Tooltip */}
        {hoveredNode && (
          <div className="absolute bottom-6 left-6 p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{hoveredNode.type} Information</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">{hoveredNode.name}</h4>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{hoveredNode.id}</p>
            {hoveredNode.type !== 'section' && (
              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                 <button className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest hover:underline">Click to Inspect</button>
              </div>
            )}
          </div>
        )}

        {/* Legend Overlay */}
        <div className="absolute top-6 right-6 p-4 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl text-[9px] font-bold uppercase tracking-widest text-slate-500 space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span>Operational</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <span>Maintenance</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-rose-500"></div>
            <span>Critical</span>
          </div>
        </div>
      </div>
      
      {/* Map Actions */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 flex justify-center items-center gap-6">
        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          Search Nodes
        </button>
        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          Reset View
        </button>
      </div>
    </div>
  );
};

export default SubstationMap;
