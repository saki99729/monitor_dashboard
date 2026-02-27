
import React from 'react';
import { Factory } from '../types';

interface NodeProps {
    label: string;
    subLabel?: string;
    status?: 'nominal' | 'warning' | 'critical';
    isRoot?: boolean;
}

const Node: React.FC<NodeProps> = ({ label, subLabel, status, isRoot }) => (
    <div className={`
    relative z-10 px-4 py-3 rounded-xl border backdrop-blur-md transition-all duration-500
    ${isRoot
            ? 'bg-emerald-600 border-emerald-400 text-white shadow-xl shadow-emerald-500/20'
            : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-500/50 hover:bg-slate-800 shadow-lg'
        }
    w-[140px] text-center
  `}>
        <p className={`text-[8px] font-black uppercase tracking-widest mb-0.5 ${isRoot ? 'text-emerald-100' : 'text-slate-500'}`}>
            {subLabel}
        </p>
        <h4 className="text-xs font-black whitespace-nowrap truncate">{label}</h4>
        {status && (
            <div className="absolute -top-1 -right-1 flex">
                <span className={`w-2.5 h-2.5 rounded-full border-2 border-slate-950 ${status === 'nominal' ? 'bg-emerald-500' : status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
                    } animate-pulse`}></span>
            </div>
        )}
    </div>
);

interface InfrastructurePageProps {
    factories: Factory[];
}

const InfrastructurePage: React.FC<InfrastructurePageProps> = () => {
    const [zoom, setZoom] = React.useState(0.8);
    const [isDragging, setIsDragging] = React.useState(false);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });
    const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 1.5));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.3));

    const handleMouseDown = (e: React.MouseEvent) => {
        if ((e.target as HTMLElement).closest('button')) return;
        setIsDragging(true);
        setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        setPosition({
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y
        });
    };

    const handleMouseUp = () => setIsDragging(false);

    return (
        <div className="h-full w-full overflow-hidden flex flex-col bg-slate-950 relative">
            {/* Zoom Controls Overlay */}
            <div className="absolute top-8 left-8 z-50 flex flex-col gap-2">
                <button
                    onClick={handleZoomIn}
                    className="w-12 h-12 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl text-white hover:bg-emerald-600 transition-all flex items-center justify-center shadow-2xl group"
                    title="Zoom In"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                </button>
                <button
                    onClick={handleZoomOut}
                    className="w-12 h-12 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl text-white hover:bg-emerald-600 transition-all flex items-center justify-center shadow-2xl group"
                    title="Zoom Out"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                </button>
                <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 px-3 py-1.5 rounded-lg text-[10px] font-black text-emerald-500 text-center uppercase tracking-widest mt-2">
                    {Math.round(zoom * 100)}%
                </div>
            </div>

            <div className="p-10 flex-shrink-0">
                <h2 className="text-4xl font-black tracking-tighter text-white uppercase italic">
                    Infrastructure <span className="text-emerald-500">Topology</span>
                </h2>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-[0.3em] mt-2">
                    Sectional supply grid & logical Registry View
                </p>
            </div>

            <div
                className={`flex-1 overflow-hidden p-10 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                <div
                    className={`min-w-[1600px] flex justify-center pb-80 pt-10 origin-top ${isDragging ? '' : 'transition-transform duration-300 ease-out'}`}
                    style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})` }}
                >
                    <div className="relative flex flex-col items-center">

                        {/* Level 0: Global Root */}
                        <div className="relative mb-[140px]">
                            <Node label="EcoSense Grid" subLabel="Control Center" isRoot />

                            {/* SVG Lines - Level 0 to Hubs */}
                            <svg className="absolute top-[55px] left-1/2 -translate-x-1/2 w-[800px] h-[120px] pointer-events-none overflow-visible">
                                <line className="animate-line-flow" x1="400" y1="0" x2="35" y2="140" stroke="#10b981" strokeWidth="2.5" strokeOpacity="0.6" />
                                <line className="animate-line-flow" x1="400" y1="0" x2="765" y2="140" stroke="#10b981" strokeWidth="2.5" strokeOpacity="0.6" />
                            </svg>
                        </div>

                        <div className="flex gap-[200px] relative">

                            {/* HUB: CEB SUPPLY 1 */}
                            <div className="flex flex-col items-center">
                                <div className="relative mb-[140px]">
                                    <Node label="CEB SUPPLY 1" subLabel="Registry 01" status="nominal" />

                                    {/* SVG Lines - To Primary & Secondary */}
                                    <svg className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[440px] h-[140px] pointer-events-none overflow-visible">
                                        {/* To Primary (Left) */}
                                        <line className="animate-line-flow" x1="220" y1="0" x2="50" y2="140" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
                                        {/* To Secondary (Right) */}
                                        <line className="animate-line-flow" x1="220" y1="0" x2="480" y2="140" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
                                    </svg>
                                </div>

                                <div className="flex gap-[200px]">
                                    {/* Section: Kynneth (Supply 1) */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative mb-[120px]">
                                            <Node label="Kynneth" subLabel="Section" status="nominal" />
                                            <svg className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[240px] h-[120px] pointer-events-none overflow-visible">
                                                <line className="animate-line-flow" x1="120" y1="0" x2="30" y2="120" stroke="#64748b" strokeWidth="1.5" strokeOpacity="0.5" />
                                                <line className="animate-line-flow" x1="120" y1="0" x2="210" y2="120" stroke="#64748b" strokeWidth="1.5" strokeOpacity="0.5" />
                                            </svg>
                                        </div>
                                        <div className="flex gap-10">
                                            <Node label="Auditorium" subLabel="Unit" status="nominal" />
                                            <Node label="Canteen" subLabel="Unit" status="nominal" />
                                        </div>
                                    </div>

                                    {/* Section: Secondary (Supply 1) */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative mb-[120px]">
                                            <Node label="Secondary" subLabel="Section" status="nominal" />
                                            <svg className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[20px] h-[120px] pointer-events-none overflow-visible">
                                                <line className="animate-line-flow" x1="10" y1="0" x2="10" y2="120" stroke="#64748b" strokeWidth="1.5" strokeOpacity="0.5" />
                                            </svg>
                                        </div>
                                        <Node label="Staff Room" subLabel="Unit" status="nominal" />
                                    </div>
                                </div>
                            </div>

                            {/* HUB: CEB SUPPLY 2 */}
                            <div className="flex flex-col items-center">
                                <div className="relative mb-[140px]">
                                    <Node label="CEB SUPPLY 2" subLabel="Registry 02" status="warning" />

                                    {/* SVG Lines - To Primary & Secondary */}
                                    <svg className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[340px] h-[140px] pointer-events-none overflow-visible">
                                        <line className="animate-line-flow" x1="170" y1="0" x2="40" y2="140" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
                                        <line className="animate-line-flow" x1="170" y1="0" x2="300" y2="140" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
                                    </svg>
                                </div>

                                <div className="flex gap-[120px]">
                                    {/* Section: Primary (Supply 2) */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative mb-[120px]">
                                            <Node label="Primary" subLabel="Section" status="warning" />
                                            <svg className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[20px] h-[120px] pointer-events-none overflow-visible">
                                                <line className="animate-line-flow" x1="10" y1="0" x2="10" y2="120" stroke="#64748b" strokeWidth="1.5" strokeOpacity="0.5" />
                                            </svg>
                                        </div>
                                        <Node label="Main Lab" subLabel="Unit" status="warning" />
                                    </div>

                                    {/* Section: Secondary (Supply 2) */}
                                    <div className="flex flex-col items-center">
                                        <div className="relative mb-[120px]">
                                            <Node label="Secondary" subLabel="Section" status="nominal" />
                                            <svg className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[20px] h-[120px] pointer-events-none overflow-visible">
                                                <line className="animate-line-flow" x1="10" y1="0" x2="10" y2="120" stroke="#64748b" strokeWidth="1.5" strokeOpacity="0.5" />
                                            </svg>
                                        </div>
                                        <Node label="IT Block" subLabel="Unit" status="nominal" />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-xl border border-white/5 px-8 py-3 rounded-2xl flex items-center gap-8 shadow-2xl z-50">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nominal</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Warning</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Critical</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InfrastructurePage;
