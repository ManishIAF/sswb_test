import { Router } from 'express';

const router = Router();

import { getAllNewMemberApplicant, newMemberApplicantById, updateNewMemberApprovalStatus } from '../../controllers/admin/newMemberApplicant.controller.js'

router.route('/').get(getAllNewMemberApplicant);
router.route('/:reg_id').get(newMemberApplicantById).patch(updateNewMemberApprovalStatus);

export default router;