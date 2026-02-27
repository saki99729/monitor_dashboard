
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AIAssistant from './components/AIAssistant';
import ChartDetailModal from './components/ChartDetailModal';
import ProfileMenu from './components/ProfileMenu';

// Pages
import DashboardPage from './pages/DashboardPage';
import InfrastructurePage from './pages/InfrastructurePage';
import ReportsPage from './pages/ReportsPage';
import ConfigPage from './pages/ConfigPage';
import LoginPage from './pages/LoginPage';

import { EcoMetrics, Factory, User } from './types';

const SRI_LANKA_DISTRICTS = [
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya',
  'Galle', 'Matara', 'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar',
  'Vavuniya', 'Mullaitivu', 'Batticaloa', 'Ampara', 'Trincomalee',
  'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla',
  'Moneragala', 'Ratnapura', 'Kegalle'
];

const INITIAL_FACTORIES: Factory[] = SRI_LANKA_DISTRICTS.map((name, index) => ({
  id: `DIST-SL-${index + 1}`,
  name: name,
  status: index % 5 === 0 ? 'warning' : 'nominal',
  divisions: [
    {
      type: 'Flora',
      branches: [
        {
          id: `BR-${name}-FL-01`,
          name: `${name} Forest Reserve`,
          status: 'nominal',
          sections: [
            {
              id: `SEC-${name}-1`,
              name: 'Conservation Zone A',
              status: 'nominal',
              subsections: [
                { id: `SUB-${name}-1-1`, name: 'Soil Moisture', status: 'nominal', value: (60 + Math.random() * 20).toFixed(1), unit: '%' },
                { id: `SUB-${name}-1-2`, name: 'Tree Health', status: 'nominal', value: (85 + Math.random() * 10).toFixed(1), unit: '%' }
              ]
            }
          ]
        }
      ]
    },
    {
      type: 'Climate',
      branches: [
        {
          id: `BR-${name}-CL-01`,
          name: `${name} Weather Station`,
          status: 'nominal',
          sections: [
            {
              id: `SEC-${name}-2`,
              name: 'Atmospheric Monitoring',
              status: 'nominal',
              subsections: [
                { id: `SUB-${name}-2-1`, name: 'Air Quality', status: 'nominal', value: (15 + Math.random() * 10).toFixed(0), unit: 'AQI' },
                { id: `SUB-${name}-2-2`, name: 'Precipitation', status: 'nominal', value: (2 + Math.random() * 5).toFixed(1), unit: 'mm' }
              ]
            }
          ]
        }
      ]
    }
  ]
}));

const INITIAL_METRICS: EcoMetrics = {
  livePower: 742.8,
  peakLoad: 942.0,
  totalCO2: 124.5,
  totalConsumption: 8420,
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [metrics, setMetrics] = useState<EcoMetrics>(INITIAL_METRICS);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState<'dashboard' | 'reports' | 'config' | 'branches'>('dashboard');

  const [factories, setFactories] = useState<Factory[]>(INITIAL_FACTORIES);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [expandedChart, setExpandedChart] = useState<{ type: 'live' | 'monthly' | 'comparison'; context?: any } | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        livePower: +(prev.livePower + (Math.random() * 6 - 3)).toFixed(1)
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (!user) {
    return <LoginPage onLogin={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return (
    <div className={`h-screen flex flex-col lg:flex-row overflow-hidden font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-all duration-500`}>
      <Sidebar
        activeView={activeView}
        onViewChange={(view) => setActiveView(view as any)}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-20 flex items-center justify-between px-8 bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-6">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 text-slate-500 hover:text-slate-900 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>

            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <span>Global Eco-Network</span>
              </div>
              <h2 className="text-xl font-black tracking-tight text-slate-800 dark:text-white uppercase">
                {activeView === 'dashboard' ? 'Monitoring Hub' :
                  activeView === 'branches' ? 'Infrastructure View' :
                    activeView === 'reports' ? 'Analytics Reports' : 'System Configuration'}
              </h2>
            </div>
          </div>
          <ProfileMenu />
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-12 custom-scrollbar bg-slate-50/50 dark:bg-transparent">
          {activeView === 'dashboard' && (
            <DashboardPage
              metrics={metrics}
              onExpandChart={(type) => setExpandedChart({ type })}
            />
          )}

          {activeView === 'branches' && (
            <InfrastructurePage factories={factories} />
          )}

          {activeView === 'reports' && <ReportsPage />}

          {activeView === 'config' && (
            <ConfigPage factories={factories} onUpdateFactories={setFactories} />
          )}
        </div>

        {expandedChart && (
          <ChartDetailModal type={expandedChart.type} initialContext={expandedChart.context} onClose={() => setExpandedChart(null)} />
        )}

        <div className="fixed bottom-8 right-8 z-50 pointer-events-none">
          {isChatOpen && (
            <div className="w-[400px] h-[600px] pointer-events-auto mb-4 animate-in slide-in-from-bottom-5">
              <AIAssistant onClose={() => setIsChatOpen(false)} />
            </div>
          )}
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="w-16 h-16 ml-auto bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 pointer-events-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
