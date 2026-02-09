import { Router } from 'express';

const router = Router();

import { payment } from '../../controllers/payment.controller.js';

router.route('/').post(payment)

export default router;
