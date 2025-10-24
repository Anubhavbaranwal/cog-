import React from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { Target } from 'lucide-react';

const CategoryRadarChart = ({ data, models, targetModels }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
          <Target className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Category Performance</h3>
      </div>
      
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={data}>
          <PolarGrid stroke="#e2e8f0" strokeWidth={1.5} />
          <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} />
          <PolarRadiusAxis angle={90} domain={[0, 1]} tick={{ fontSize: 10 }} tickCount={6} />
          {Object.entries(models).map(([key, model]) => (
            targetModels[key] && (
              <Radar
                key={key}
                name={model.name}
                dataKey={key}
                stroke={model.color}
                fill={model.color}
                fillOpacity={0.15}
                strokeWidth={3}
              />
            )
          ))}
          <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 600 }} />
          <Tooltip 
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }}
            formatter={(value) => `${(value * 100).toFixed(0)}%`}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryRadarChart;