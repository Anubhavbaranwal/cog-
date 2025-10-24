import { DATASET_CATEGORIES } from '../data/constant.js';

export function generateCategoryPerformance(currentModels) {
  return DATASET_CATEGORIES.map(category => {
    const point = { category };
    Object.entries(currentModels).forEach(([key, model]) => {
      const baseScore = 0.5 + (model.baseTokens / 10000);
      const variance = (Math.sin(key.length + category.length) + 1) * 0.10;
      point[key] = Math.min(1, baseScore + variance);
    });
    return point;
  });
}
