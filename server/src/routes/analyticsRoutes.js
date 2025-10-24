import express from 'express';
import {
  getMetrics, getCategories, getTimeSeries, getCosts, getAlerts
} from '../controllers/analyticsController.js';

const router = express.Router();

router.post('/metrics', getMetrics);
router.post('/categories', getCategories);
router.post('/timeseries', getTimeSeries);
router.post('/costs', getCosts);
router.post('/alerts', getAlerts);

export default router;
