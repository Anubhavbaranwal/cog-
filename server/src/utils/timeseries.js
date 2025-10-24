export function generateTimeSeries(currentModels, days = 30) {
  const data = [];
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const point = { date: date.toISOString().split('T')[0], timestamp: date.getTime() };

    Object.entries(currentModels).forEach(([key]) => {
      const trend = 0.6 + (Math.sin(i / 5) * 0.2);
      const noise = Math.random() * 0.1;
      point[key] = Math.min(0.95, trend + noise);
    });

    data.push(point);
  }
  return data;
}
