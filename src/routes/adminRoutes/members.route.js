import { Router } from 'express';

const router = Router();

import { getAllMembers, getMemberByID, updateMemberById } from '../../controllers/admin/member.controller.js';

router.route('/').get(getAllMembers)

router.route('/:memberid').get(getMemberByID).patch(updateMemberById)

export default router;