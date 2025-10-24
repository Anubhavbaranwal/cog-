import React from 'react';
import { Filter, Target, CheckCircle, X } from 'lucide-react';
import { DATASET_CATEGORIES, TONES } from '../../services/apiService';

const ModelSelector = ({ models, targetModels, updateTargetModel, handleRemoveModel, filters, updateFilter }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Model Selector Panel */}
      <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
            <Target className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Active Models</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(models).map(([key, model]) => (
            <div key={key} className="relative group">
              <button
                onClick={() => updateTargetModel(key)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                  targetModels[key]
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md'
                    : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div 
                    className="w-4 h-4 rounded-full shadow-sm" 
                    style={{ backgroundColor: model.color }} 
                  />
                  <span className="font-bold text-slate-900 text-sm">
                    {model.name}
                  </span>
                  {targetModels[key] && (
                    <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span>{model.vendor}</span>
                  <span>•</span>
                  <span>v{model.version}</span>
                </div>
              </button>
              {Object.keys(models).length > 1 && (
                <button
                  onClick={() => handleRemoveModel(key)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 shadow-lg"
                  aria-label={`Remove ${model.name}`}
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Filter Panel */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
            <Filter className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Filters</h3>
        </div>
        <div className="space-y-4 text-black">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Dataset</label>
            <select
              value={filters.dataset}
              onChange={(e) => updateFilter('dataset', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
            >
              <option value="all">All Datasets</option>
              {DATASET_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Tone</label>
            <select
              value={filters.tone}
              onChange={(e) => updateFilter('tone', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
            >
              <option value="all">All Tones</option>
              {TONES.map(tone => (
                <option key={tone} value={tone}>{tone}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Length</label>
            <select
              value={filters.length}
              onChange={(e) => updateFilter('length', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
            >
              <option value="all">All Lengths</option>
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="long">Long</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelSelector;