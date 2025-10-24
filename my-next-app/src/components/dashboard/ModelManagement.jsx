'use client';

import { Plus, X } from 'lucide-react';

export default function ModelManagement({ 
  models, 
  targetModels, 
  onUpdateTargetModel, 
  onRemoveModel, 
  onAddModel,
  showModelManager,
  setShowModelManager 
}) {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Model Management</h1>

      {/* Model Management Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">All Models</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowModelManager(!showModelManager)}
              className="px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 border border-slate-300 rounded-lg hover:border-slate-400"
            >
              {showModelManager ? 'Hide Details' : 'Show Details'}
            </button>
            <button
              onClick={onAddModel}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-blue-600 hover:text-blue-700 border border-blue-300 rounded-lg hover:border-blue-400"
            >
              <Plus className="w-4 h-4" />
              Add Model
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(models).map(([key, model]) => (
            <div key={key} className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded" 
                    style={{ backgroundColor: model.color }} 
                  />
                  <span className="font-medium text-slate-900">{model.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onUpdateTargetModel(key)}
                    className={`px-2 py-1 text-xs rounded ${
                      targetModels[key]
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {targetModels[key] ? 'Active' : 'Inactive'}
                  </button>
                  {Object.keys(models).length > 1 && (
                    <button
                      onClick={() => onRemoveModel(key)}
                      className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                      title="Remove Model"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
              
              {showModelManager && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Cost per token:</span>
                    <span className="font-medium">${model.costPerToken || 0.0001}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Base tokens:</span>
                    <span className="font-medium">{model.baseTokens || 1000}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Status:</span>
                    <span className={`font-medium ${model.enabled ? 'text-green-600' : 'text-red-600'}`}>
                      {model.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
