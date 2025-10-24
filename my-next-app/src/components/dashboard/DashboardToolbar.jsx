import React from 'react';
import { RefreshCw, Download, Filter } from 'lucide-react';

const DashboardToolbar = ({ aggregateStats, timeRange, setTimeRange, refreshMetrics }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm mt-3 mb-0 mx-7 border border-slate-200 rounded-lg  px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* System Status and Last Sync */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
            <span className="text-sm font-semibold text-slate-700">System Healthy</span>
          </div>
          <div className="h-4 w-px bg-slate-300"></div>
          <div className="text-sm text-slate-600">
            Last sync: <span className="font-medium text-slate-900">{new Date().toLocaleTimeString()}</span>
          </div>
          
          {/* Aggregate Stats (Quick View) */}
          {aggregateStats && (
            <>
              <div className="h-4 w-px bg-slate-300"></div>
              <div className="text-sm text-slate-600">
                Avg Quality: <span className="font-bold text-blue-600">{(aggregateStats.avgQuality * 100).toFixed(1)}%</span>
              </div>
              <div className="text-sm text-slate-600">
                Avg Latency: <span className="font-bold text-blue-600">{aggregateStats.avgResponseTime.toFixed(2)}s</span>
              </div>
            </>
          )}
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:border-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          {/* Refresh Button */}
          <button 
            onClick={() => refreshMetrics()}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 rounded-lg border border-slate-300 hover:border-slate-400 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          
          {/* Export Button (Placeholder) */}
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 rounded-lg border border-slate-300 hover:border-slate-400 transition-all">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardToolbar;