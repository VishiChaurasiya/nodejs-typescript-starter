import express, { Router } from 'express';

import { InfoController, HealthController } from '@controllers/index.js';
import userRoutes from '@routes/v1/user-routes.js';

const router: Router = express.Router();

router.get('/info', InfoController.info);

router.get('/health', HealthController.healthCheck);
router.get('/health/ready', HealthController.readiness);
router.get('/health/live', HealthController.liveness);

// User routes
router.use('/users', userRoutes);

export default router;
