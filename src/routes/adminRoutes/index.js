import { Router } from 'express';

const router = Router();

import newMemberApplicantRoute from './newMemberApplicant.route.js'
import memberRoute from './members.route.js'
import membershipRoute from './membership.route.js'
import newsRoute from './news.route.js'
import eventRoute from './event.route.js'

import { isAuthentic } from '../../middleware/authenticate.middleware.js';
import { isAuthorize } from "../../middleware/authorize.middleware.js";

router.use(isAuthentic);
router.use(isAuthorize('admin'));

router.use('/new-member-applicant', newMemberApplicantRoute)
router.use('/member', memberRoute);
router.use('/membership', membershipRoute);
router.use('/event', eventRoute);
router.use('/news', newsRoute);


export default router;