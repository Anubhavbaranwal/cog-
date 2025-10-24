export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api/v1';

export const apiService = {
  async getModels() {
    const res = await fetch(`${API_BASE}/models`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch models');
    
    return res.json();
  },

  async getPerformanceMetrics(models, filters) {
    const res = await fetch(`${API_BASE}/metrics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ models, filters })
    });
    if (!res.ok) throw new Error('Failed to fetch metrics');
    return res.json();
    },

  async getCategoryPerformance(models) {
    const res = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ models })
    });
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  async getTimeSeriesData(models, days = 30) {
    const res = await fetch(`${API_BASE}/timeseries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ models, days })
    });
    if (!res.ok) throw new Error('Failed to fetch time series');
    return res.json();
  },

  async getCostAnalysis(models) {
    const res = await fetch(`${API_BASE}/costs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ models })
    });
    if (!res.ok) throw new Error('Failed to fetch costs');
    return res.json();
  },

  async getAlerts(models, metrics) {
    const res = await fetch(`${API_BASE}/alerts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ models, metrics })
    });
    if (!res.ok) throw new Error('Failed to fetch alerts');
    return res.json();
  }
};

export const AVAILABLE_COLORS = [
  '#00D9FF', '#1E3A8A', '#FCD34D', '#EC4899', '#10B981', '#F59E0B', 
  '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316', '#EC4899'
];

export const DATASET_CATEGORIES = [
  'Reasoning', 'Code Generation', 'Creative Writing', 
  'Factual Knowledge', 'Instruction Following'
];

export const TONES = ['Neutral Tone', 'Casual Tone', 'Articulate Tone', 'Angry Tone'];