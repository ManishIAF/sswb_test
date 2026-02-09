import { Router } from 'express';

const router = Router();

import memberOnBoardingRoute from './memberOnBoarding.route.js'
import paymentRoute from './payment.route.js'
import newsRoute from './news.route.js'
import eventRoute from './event.route.js'

router.use('/member-on-boarding', memberOnBoardingRoute);
router.use('/payment', paymentRoute)
router.use('/news', newsRoute)
router.use('/event', eventRoute)


export default router;