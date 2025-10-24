import React from 'react';
import { AlertTriangle, X, CheckCircle } from 'lucide-react';

const SystemAlerts = ({ alerts, models }) => {
  if (alerts.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-sm rounded-xl border border-blue-200/50 p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">System Alerts</h3>
        <div className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
          {alerts.length} Active
        </div>
      </div>
      
      <div className="space-y-2">
        {alerts.map((alert, idx) => {
          const isError = alert.type === 'error';
          const isWarning = alert.type === 'warning';
          const borderColor = isError ? 'border-red-200' : isWarning ? 'border-yellow-200' : 'border-green-200';
          const dotClass = isError ? 'bg-red-500 animate-pulse' : isWarning ? 'bg-yellow-500' : 'bg-green-500';

          return (
            <div 
              key={idx}
              className={`flex items-center gap-3 p-3 bg-white/80 backdrop-blur-sm rounded-lg border ${borderColor}`}
            >
              <div className={`w-2 h-2 rounded-full ${dotClass}`}></div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">{alert.message}</span>
                  {alert.model && models[alert.model] && (
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-full">
                      {models[alert.model].name}
                    </span>
                  )}
                </div>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SystemAlerts;