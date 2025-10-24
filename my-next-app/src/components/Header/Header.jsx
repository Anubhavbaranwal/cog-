// components/dashboard/DashboardHeader.js
import React from 'react';
import { Brain, Plus, Home, BarChart3 } from 'lucide-react';

const DashboardHeader = ({ models, targetModels, activeTab, setActiveTab, setShowAddModal }) => {
  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'models', label: 'Models', icon: Brain }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-40 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-bold text-slate-900">LLM Analytics Hub</h1>
                  <div className="px-2.5 py-1 bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 text-xs font-bold rounded-full border border-emerald-300">
                    PRODUCTION
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">Real-time model monitoring & analytics</p>
              </div>
            </div>
          </div>
          
          {/* Stats and Add Model Button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
              <div className="text-sm">
                <span className="font-bold text-slate-900">{Object.keys(models).length}</span>
                <span className="text-slate-600 mx-1">Models</span>
                <span className="text-slate-400">•</span>
                <span className="font-bold text-blue-600 ml-1">{Object.values(targetModels).filter(Boolean).length}</span>
                <span className="text-slate-600 ml-1">Active</span>
              </div>
            </div>
            
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              Add Model
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="px-6 border-t border-slate-200/60">
        <div className="flex space-x-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-3 px-4 border-b-2 transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-semibold text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;