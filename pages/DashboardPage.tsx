
import React from 'react';
import StatCard from '../components/StatCard';
import LivePowerChart from '../components/LivePowerChart';
import DailyBarChart from '../components/DailyBarChart';
import ComparisonChart from '../components/ComparisonChart';
import LoadMeter from '../components/LoadMeter';
import { EcoMetrics } from '../types';

interface DashboardPageProps {
    metrics: EcoMetrics;
    onExpandChart: (type: 'live' | 'monthly' | 'comparison') => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ metrics, onExpandChart }) => {
    return (
        <div className="space-y-12">
            <section>
                <div className="flex items-center gap-4 mb-8">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Critical Infrastructure Metrics</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent dark:from-slate-800"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        label="Live Energy Draw"
                        value={metrics.livePower}
                        unit="MW"
                        trend={1.4}
                        color="blue"
                        isOnline={true}
                        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                    />
                    <StatCard
                        label="Biosphere Score"
                        value={94.2}
                        unit="%"
                        trend={0.1}
                        color="emerald"
                        isOnline={true}
                        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                    />
                    <StatCard
                        label="Peak Infrastructure"
                        value={metrics.peakLoad}
                        unit="MW"
                        trend={-0.4}
                        color="rose"
                        isOnline={false}
                        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8l2-2m0 0l2 2m-2-2v10a1 1 0 01-1 1h-2.586a1 1 0 01-.707-.293l-2.414-2.414a1 1 0 00-.707-.293h-3.172a1 1 0 00-.707.293l-2.414 2.414A1 1 0 013.586 19H1"></path></svg>}
                    />
                    <StatCard
                        label="Aggregated Usage"
                        value={24.8}
                        unit="MWh"
                        trend={2.2}
                        color="amber"
                        isOnline={true}
                        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                    />
                </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-10">
                <div className="h-[450px]">
                    <LivePowerChart onViewMore={() => onExpandChart('live')} />
                </div>
                <div className="h-[450px]">
                    <DailyBarChart />
                </div>
                <div className="h-[450px]">
                    <LoadMeter currentLoad={metrics.livePower} maxCapacity={1000} />
                </div>
                <div className="h-[450px]">
                    <ComparisonChart />
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
