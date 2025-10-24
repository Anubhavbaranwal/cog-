export function generatePerformanceMetrics(currentModels) {
  const baselineProfiles = {
    'gpt-4o': { quality: 0.92, speed: 1.2, success: 98.5, efficiency: 3.1 },
    'gpt-4o-mini': { quality: 0.81, speed: 0.6, success: 97.2, efficiency: 5.4 },
    'llama-4': { quality: 0.86, speed: 0.9, success: 96.8, efficiency: 2.8 },
    'claude-3.7': { quality: 0.94, speed: 0.8, success: 98.9, efficiency: 3.2 }
  };

  const metrics = {};
  Object.entries(currentModels).forEach(([key, model]) => {
    const baseline = baselineProfiles[key] || {
      quality: 0.75 + (model.baseTokens / 8000),
      speed: 0.5 + (model.baseTokens / 2000),
      success: 95 + (model.baseTokens / 500),
      efficiency: (model.baseTokens / model.costPerToken) / 200000
    };

    const variation = () => 0.95 + (Math.random() * 0.1);
    metrics[key] = {
      qualityScore: Math.min(0.99, baseline.quality * variation()),
      responseTime: Math.max(0.3, baseline.speed * variation()),
      successRate: Math.min(99.9, baseline.success * variation()),
      costEfficiency: baseline.efficiency * variation(),
      tokensProcessed: Math.floor((500000 + Math.random() * 1500000) * (model.baseTokens / 1500)),
      requestCount: Math.floor((10000 + Math.random() * 90000) * (2 - model.costPerToken * 10000))
    };
  });
  return metrics;
}
