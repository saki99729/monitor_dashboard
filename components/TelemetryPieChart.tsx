
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface TelemetryData {
  id: string;
  name: string;
  val: string;
  type: string;
  normalizedValue: number;
}

const COLORS = ['#10b981', '#06b6d4', '#f59e0b', '#84cc16'];

const TelemetryPieChart: React.FC<{ data: any[] }> = ({ data }) => {
  // Normalize disparate values for visualization purposes
  const processedData = data.map(item => {
    let numeric = 0;
    if (item.type === 'Biodiversity') numeric = parseFloat(item.val);
    else if (item.type === 'Air Quality') numeric = (parseFloat(item.val) / 50) * 100; // Assuming 50ppm is a baseline
    else if (item.type === 'Hydration') numeric = (parseFloat(item.val.replace('Ph ', '')) / 14) * 100;
    else if (item.type === 'Solar') numeric = (parseFloat(item.val) / 1000) * 100;
    else numeric = 50;

    return {
      ...item,
      value: numeric || 25, // Fallback for visualization
      displayName: `${item.id} (${item.val})`
    };
  });

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={processedData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={8}
              dataKey="value"
              animationBegin={0}
              animationDuration={1500}
            >
              {processedData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #334155', 
                borderRadius: '12px',
                fontSize: '12px',
                color: '#fff'
              }}
              itemStyle={{ color: '#fff' }}
              formatter={(value: any, name: any, props: any) => [props.payload.val, props.payload.type]}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              formatter={(value, entry: any) => (
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">
                  {entry.payload.id}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {processedData.map((item, idx) => (
          <div key={item.id} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 flex flex-col">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{item.type}</span>
            <span className="text-xs font-black text-slate-700 dark:text-slate-200">{item.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TelemetryPieChart;
