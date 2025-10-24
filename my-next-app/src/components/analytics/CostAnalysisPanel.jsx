import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'; 
import { DollarSign, Activity } from 'lucide-react';

const CostAnalysisPanel = ({ models, costAnalysis, targetModels, performanceMetrics }) => {
  const pieData = Object.entries(costAnalysis)
    .filter(([key]) => targetModels[key])
    .map(([key, costs]) => ({
      name: models[key].name,
      value: costs.dailyCost,
      color: models[key].color
    }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Cost Breakdown</h3>
        </div>
        
        <div className="space-y-4">
          {Object.entries(costAnalysis).map(([key, costs]) => {
            if (!targetModels[key]) return null;
            const model = models[key];
            const metrics = performanceMetrics[key];

            return (
              <div key={key} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: model.color }} 
                    />
                    <span className="font-bold text-slate-900 text-sm">{model.name}</span>
                  </div>
                  <span className="text-lg font-bold text-slate-900">
                    ${costs.dailyCost.toFixed(4)}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-slate-600 mb-1">Daily Requests</div>
                    <div className="font-bold text-slate-900">
                      {(costs.dailyRequests / 1000).toFixed(1)}K
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-600 mb-1">Daily Tokens</div>
                    <div className="font-bold text-slate-900">
                      {(costs.dailyTokens / 1000000).toFixed(2)}M
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-600 mb-1">Cost/Request</div>
                    <div className="font-bold text-slate-900">
                      ${costs.costPerRequest.toFixed(6)}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-600 mb-1">Monthly Est.</div>
                    <div className="font-bold text-slate-900">
                      ${costs.monthlyCost.toFixed(2)}
                    </div>
                  </div>
                </div>
                {metrics && (
                  <div className="mt-3 pt-3 border-t border-slate-200 flex justify-between text-xs">
                    <span className="text-slate-600">Cost Efficiency</span>
                    <span className="font-bold text-slate-900">{metrics.costEfficiency.toFixed(2)} pts</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Cost Distribution</h3>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => [`$${value.toFixed(4)}`, 'Daily Cost']}
              contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', marginTop: '20px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CostAnalysisPanel;