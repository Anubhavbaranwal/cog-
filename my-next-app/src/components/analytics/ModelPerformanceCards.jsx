import React from 'react';

const ModelPerformanceCards = ({ models, performanceMetrics, targetModels }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.entries(performanceMetrics)
        .filter(([key]) => targetModels[key])
        .map(([key, metrics]) => {
          const model = models[key];
          
          return (
            <div key={key} className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${model.color}20` }}
                >
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: model.color }} 
                  />
                </div>
                <div>
                  <div className="font-bold text-slate-900">{model.name}</div>
                  <div className="text-xs text-slate-500">{model.vendor}</div>
                </div>
              </div>
              
              <div className="space-y-3">
                {/* Quality Score Bar */}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Quality Score</span>
                  <span className="text-sm font-bold text-slate-900">
                    {(metrics.qualityScore * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${metrics.qualityScore * 100}%`,
                      backgroundColor: model.color 
                    }}
                  ></div>
                </div>
                
                {/* Detailed Metrics */}
                <div className="pt-2 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600">Response Time</span>
                    <span className="font-bold text-slate-900">{metrics.responseTime.toFixed(2)}s</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600">Success Rate</span>
                    <span className="font-bold text-slate-900">{metrics.successRate.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600">Tokens Processed</span>
                    <span className="font-bold text-slate-900">
                      {(metrics.tokensProcessed / 1000000).toFixed(2)}M
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default ModelPerformanceCards;