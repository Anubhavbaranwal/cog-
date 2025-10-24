import { models } from '../data/models.js';
import { asynchandling } from '../helper/asynchandling.js';
import { ApiResponse } from '../helper/ApiResponse.js';
import { ApiError } from '../helper/ApiError.js';

export const getModels = asynchandling(async (req, res, next) => {
  if (Object.keys(models).length === 0) {
    throw new ApiError(404, 'No models found');
  }
  res
    .status(200)
    .json(new ApiResponse(200, models, 'Models fetched successfully').data);
});

export const addModel = asynchandling(async (req, res, next) => {
  const { key, data } = req.body || {};
  if (!key || !data) {
    throw new ApiError(400, 'key and data required');
  }
  models[key] = data;
  res
    .status(201)
    .json(new ApiResponse(201, models, 'Model added successfully').data);
});

export const deleteModel = asynchandling(async (req, res, next) => {
  const { key } = req.params;
  if (!models[key]) {
    throw new ApiError(404, 'Model not found');
  }
  delete models[key];
  res
    .status(200)
    .json(new ApiResponse(200, models, 'Model deleted successfully').data);
});
