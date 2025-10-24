import React from 'react';
import { X } from 'lucide-react';

const ModelManagerCard = ({ modelKey, model, targetModels, updateTargetModel, handleRemoveModel }) => {
  return (
    <div key={modelKey} className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300 group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
            style={{ backgroundColor: `${model.color}20` }}
          >
            <div 
              className="w-6 h-6 rounded-full" 
              style={{ backgroundColor: model.color }} 
            />
          </div>
          <div>
            <div className="font-bold text-slate-900 text-lg">{model.name}</div>
            <div className="text-sm text-slate-500">{model.vendor}</div>
          </div>
        </div>
        
        <button
          onClick={() => handleRemoveModel(modelKey)}
          className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
          title="Remove Model"
          aria-label={`Remove ${model.name}`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Key / Version</span>
          <span className="font-semibold text-slate-900">{modelKey} / v{model.version}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Cost/Token</span>
          <span className="font-semibold text-slate-900">${model.costPerToken.toFixed(6)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Base Tokens</span>
          <span className="font-semibold text-slate-900">{model.baseTokens.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Last Updated</span>
          <span className="font-semibold text-slate-900">
            {new Date(model.lastUpdated).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      <button
        onClick={() => updateTargetModel(modelKey)}
        className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
          targetModels[modelKey]
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
        }`}
      >
        {targetModels[modelKey] ? '✓ Active in Dashboard' : 'Activate in Dashboard'}
      </button>
    </div>
  );
};

export default ModelManagerCard;