import { Router } from 'express';
import { login, getMe, logout, completeOnboarding } from './auth.controller.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

router.post('/login', login);
router.get('/me', authenticate, getMe);
router.post('/onboarding', authenticate, completeOnboarding);
router.post('/logout', authenticate, logout);

export default router;
