export function generateCosts(currentModels) {
  const analysis = {};
  Object.entries(currentModels).forEach(([key, model]) => {
    const dailyRequests = 10000 + Math.random() * 90000;
    const avgTokensPerRequest = model.baseTokens * (0.8 + Math.random() * 0.4);
    const dailyTokens = dailyRequests * avgTokensPerRequest;
    const dailyCost = dailyTokens * model.costPerToken;

    analysis[key] = {
      dailyRequests: Math.floor(dailyRequests),
      dailyTokens: Math.floor(dailyTokens),
      dailyCost,
      monthlyCost: dailyCost * 30,
      costPerRequest: dailyCost / dailyRequests
    };
  });
  return analysis;
}
