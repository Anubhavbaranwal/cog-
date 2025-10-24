import React from 'react';
import { BarChart3 } from 'lucide-react';

const ModelComparisonTable = ({ models, performanceMetrics, costAnalysis, targetModels }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Model Comparison</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-slate-200">
              <th className="text-left py-3 px-4 text-xs font-bold text-slate-700 uppercase">Model</th>
              <th className="text-center py-3 px-4 text-xs font-bold text-slate-700 uppercase">Quality</th>
              <th className="text-center py-3 px-4 text-xs font-bold text-slate-700 uppercase">Response Time</th>
              <th className="text-center py-3 px-4 text-xs font-bold text-slate-700 uppercase">Success Rate</th>
              <th className="text-center py-3 px-4 text-xs font-bold text-slate-700 uppercase">Requests</th>
              <th className="text-center py-3 px-4 text-xs font-bold text-slate-700 uppercase">Cost/Day</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(models).map(([key, model]) => {
              const metrics = performanceMetrics[key];
              const costs = costAnalysis[key];
              if (!metrics || !costs) return null;
              
              const qualityColor = metrics.qualityScore > 0.85 ? 'bg-green-500' : metrics.qualityScore > 0.7 ? 'bg-yellow-500' : 'bg-red-500';
              const timeColor = metrics.responseTime < 1 ? 'bg-green-500' : metrics.responseTime < 2 ? 'bg-yellow-500' : 'bg-red-500';

              return (
                <tr key={key} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full shadow-sm" 
                        style={{ backgroundColor: model.color }} 
                      />
                      <div>
                        <div className="text-sm font-bold text-slate-900">{model.name}</div>
                        <div className="text-xs text-slate-500">{model.vendor}</div>
                      </div>
                      {targetModels[key] && (
                        <div className="w-2 h-2 bg-green-500 rounded-full ml-auto" title="Active"></div>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {(metrics.qualityScore * 100).toFixed(1)}%
                      </span>
                      <div className={`w-2 h-2 rounded-full ${qualityColor}`}></div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {metrics.responseTime.toFixed(2)}s
                      </span>
                      <div className={`w-2 h-2 rounded-full ${timeColor}`}></div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-bold text-slate-900">
                      {metrics.successRate.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-bold text-slate-900">
                      {(metrics.requestCount / 1000).toFixed(1)}K
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-bold text-slate-900">
                      ${costs.dailyCost.toFixed(4)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModelComparisonTable;