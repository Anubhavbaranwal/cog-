import express from 'express';
import { getModels, addModel, deleteModel } from '../controllers/modelController.js';

const router = express.Router();

router.get('/', getModels);
router.post('/', addModel);
router.delete('/:key', deleteModel);

export default router;
