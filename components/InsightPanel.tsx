
import React from 'react';
import { EnergyInsight } from '../types';

interface InsightPanelProps {
  insights: EnergyInsight[];
  loading: boolean;
}

const InsightPanel: React.FC<InsightPanelProps> = ({ insights, loading }) => {
  if (loading) {
    return (
      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 h-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 animate-pulse">Analyzing Grid Dynamics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 flex flex-col h-full">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
        Grid Operations & Insights
      </h3>
      <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1 pr-2">
        {insights.map((insight, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-900/50 border border-slate-700/50 group hover:border-cyan-500/30 transition-colors">
            <div className="flex items-center justify-between mb-1">
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                insight.urgency === 'high' ? 'bg-rose-500/20 text-rose-400' :
                insight.urgency === 'medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'
              }`}>
                {insight.urgency} Urgency
              </span>
            </div>
            <h4 className="font-semibold text-slate-100 mb-1">{insight.title}</h4>
            <p className="text-sm text-slate-400 mb-3 leading-relaxed">{insight.description}</p>
            <div className="p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/10">
              <span className="text-[10px] font-bold text-cyan-400 block mb-1 uppercase tracking-tight">Standard Operating Procedure</span>
              <p className="text-xs text-cyan-200/80 italic">{insight.recommendation}</p>
            </div>
          </div>
        ))}
        {insights.length === 0 && (
          <p className="text-center text-slate-500 text-sm mt-8 italic">Telemetry stable. Grid within nominal operating parameters.</p>
        )}
      </div>
    </div>
  );
};

export default InsightPanel;
