import express, { Router } from 'express';

import { InfoController, HealthController } from '@controllers/index.js';

const router: Router = express.Router();

router.get('/info', InfoController.info);

router.get('/health', HealthController.healthCheck);
router.get('/health/ready', HealthController.readiness);
router.get('/health/live', HealthController.liveness);

export default router;
