import { generatePerformanceMetrics } from '../utils/metrics.js';
import { generateCategoryPerformance } from '../utils/categories.js';
import { generateTimeSeries } from '../utils/timeseries.js';
import { generateCosts } from '../utils/costs.js';
import { generateAlerts } from '../utils/alerts.js';
import { models } from '../data/models.js';
import { asynchandling } from '../helper/asynchandling.js';
import { ApiResponse } from '../helper/ApiResponse.js';
import { ApiError } from '../helper/ApiError.js';

export const getMetrics = asynchandling(async (req, res, next) => {
  const currentModels = req.body?.models || models;
  if (!currentModels || Object.keys(currentModels).length === 0) {
    throw new ApiError(404, 'No models found');
  }
  const data = generatePerformanceMetrics(currentModels);
  res.status(200).json(new ApiResponse(200, data, 'Performance metrics fetched successfully').data);
});

export const getCategories = asynchandling(async (req, res, next) => {
  const currentModels = req.body?.models || models;
  if (!currentModels || Object.keys(currentModels).length === 0) {
    throw new ApiError(404, 'No models found');
  }
  const data = generateCategoryPerformance(currentModels);
  res.status(200).json(new ApiResponse(200, data, 'Category performance fetched successfully').data);
});

export const getTimeSeries = asynchandling(async (req, res, next) => {
  const currentModels = req.body?.models || models;
  const days = Number(req.body?.days || 30);
  if (!currentModels || Object.keys(currentModels).length === 0) {
    throw new ApiError(404, 'No models found');
  }
  const data = generateTimeSeries(currentModels, days);
  res.status(200).json(new ApiResponse(200, data, 'Time series data fetched successfully').data);
});

export const getCosts = asynchandling(async (req, res, next) => {
  const currentModels = req.body?.models || models;
  if (!currentModels || Object.keys(currentModels).length === 0) {
    throw new ApiError(404, 'No models found');
  }
  const data = generateCosts(currentModels);
  res.status(200).json(new ApiResponse(200, data, 'Costs data fetched successfully').data);
});

export const getAlerts = asynchandling(async (req, res, next) => {
  const currentModels = req.body?.models || models;
  const metrics = req.body?.metrics || generatePerformanceMetrics(currentModels);
  if (!currentModels || Object.keys(currentModels).length === 0) {
    throw new ApiError(404, 'No models found');
  }
  const data = generateAlerts(currentModels, metrics);
  res.status(200).json(new ApiResponse(200, data, 'Alerts data fetched successfully').data);
});
