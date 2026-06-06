import express from 'express';
import { help } from '../controllers/aiController.js';

const router = express.Router();

// Public help endpoint (lightweight)
router.post('/help', help);

export default router;
