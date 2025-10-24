import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

const PerformanceAreaChart = ({ data, models, targetModels }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
          <Activity className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Performance Trend</h3>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>
          <defs>
            {Object.entries(models).map(([key, model]) => (
              <linearGradient key={key} id={`color-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={model.color} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={model.color} stopOpacity={0}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 10, fill: '#94A3B8' }} 
            tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          />
          <YAxis 
            tick={{ fontSize: 10, fill: '#94A3B8' }} 
            domain={[0, 1]} 
            tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }}
            formatter={(value) => `${(value * 100).toFixed(1)}%`}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          {Object.entries(models).map(([key, model]) => (
            targetModels[key] && (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                stroke={model.color}
                fill={`url(#color-${key})`}
                strokeWidth={2}
                name={model.name}
              />
            )
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceAreaChart;