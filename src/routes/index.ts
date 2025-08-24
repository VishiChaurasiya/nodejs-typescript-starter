import v1Routes from '@routes/v1/index.js';
import express, { Router } from 'express';

const router: Router = express.Router();

router.use('/v1', v1Routes);

export default router;
