export function generateAlerts(currentModels, metrics) {
  const alerts = [];

  Object.entries(metrics).forEach(([key, metric]) => {
    if (metric.responseTime > 2) {
      alerts.push({
        type: 'warning', model: key,
        message: `High response time detected (${metric.responseTime.toFixed(2)}s)`,
        severity: 'medium', timestamp: new Date().toISOString()
      });
    }
    if (metric.successRate < 97) {
      alerts.push({
        type: 'error', model: key,
        message: `Success rate below threshold (${metric.successRate.toFixed(1)}%)`,
        severity: 'high', timestamp: new Date().toISOString()
      });
    }
  });

  const bestPerformer = Object.entries(metrics).reduce((best, [key, metric]) =>
    metric.qualityScore > (best.metric?.qualityScore || 0) ? { key, metric } : best
  , {});

  if (bestPerformer.key) {
    alerts.push({
      type: 'success', model: bestPerformer.key,
      message: `Top performer with ${(bestPerformer.metric.qualityScore * 100).toFixed(1)}% quality score`,
      severity: 'low', timestamp: new Date().toISOString()
    });
  }

  return alerts.slice(0, 5);
}
