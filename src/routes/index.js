import { Router } from 'express';

const router = Router();

import adminRoutes from './adminRoutes/index.js'
import publicRoutes from './publicRoutes/index.js'
import authRoutes from './authRoutes/auth.router.js'

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/public', publicRoutes);

export default router;