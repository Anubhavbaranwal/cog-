import React from 'react';
import { Plus, X } from 'lucide-react';
import { AVAILABLE_COLORS } from '../../services/apiService';

const AddModelModal = ({ showAddModal, setShowAddModal, newModel, setNewModel, handleAddModel }) => {
  if (!showAddModal) return null;

  const isDisabled = !newModel.name.trim() || !newModel.key.trim();

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg mx-4 transform transition-all duration-300 scale-100 animate-in slide-in-from-bottom-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Add New Model</h3>
          </div>
          <button
            onClick={() => setShowAddModal(false)}
            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all duration-200"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Model Name *</label>
            <input
              type="text"
              value={newModel.name}
              onChange={(e) => setNewModel(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., GPT-5, Claude 4"
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Model Key (unique identifier) *</label>
            <input
              type="text"
              value={newModel.key}
              onChange={(e) => setNewModel(prev => ({ ...prev, key: e.target.value }))}
              placeholder="e.g., gpt-5, claude-4"
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Vendor</label>
              <input
                type="text"
                value={newModel.vendor}
                onChange={(e) => setNewModel(prev => ({ ...prev, vendor: e.target.value }))}
                placeholder="e.g., OpenAI"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Version</label>
              <input
                type="text"
                value={newModel.version}
                onChange={(e) => setNewModel(prev => ({ ...prev, version: e.target.value }))}
                placeholder="e.g., 4.0"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Color Theme</label>
            <div className="grid grid-cols-6 gap-2">
              {AVAILABLE_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setNewModel(prev => ({ ...prev, color }))}
                  className={`w-full h-10 rounded-lg border-2 transition-all duration-200 hover:scale-110 ${
                    newModel.color === color ? 'border-slate-900 shadow-lg scale-110' : 'border-slate-200 hover:border-slate-400'
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Cost per Token ($)</label>
              <input
                type="number"
                step="0.000001"
                value={newModel.costPerToken}
                onChange={(e) => setNewModel(prev => ({ ...prev, costPerToken: parseFloat(e.target.value) || 0.0001 }))}
                placeholder="0.0001"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Base Tokens</label>
              <input
                type="number"
                value={newModel.baseTokens}
                onChange={(e) => setNewModel(prev => ({ ...prev, baseTokens: parseInt(e.target.value) || 1000 }))}
                placeholder="1000"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm transition-all text-sm"
              />
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-8">
          <button
            onClick={() => setShowAddModal(false)}
            className="flex-1 px-6 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 border border-slate-300 rounded-xl hover:border-slate-400 hover:bg-slate-50 transition-all duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleAddModel}
            disabled={isDisabled}
            className="flex-1 px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 disabled:transform-none disabled:opacity-50"
          >
            Add Model
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddModelModal;