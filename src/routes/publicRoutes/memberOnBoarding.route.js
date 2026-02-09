import { Router } from 'express';

const router = Router();


import multer from 'multer';
import { validate } from '../../middleware/validate.js';
import { memberRegistrationValidationSchema } from '../../validations/member.validation.js';

import { MemberRegistration, initiateNewMemberApplicantPayment } from '../../controllers/public/memberOnBoarding.controller.js';

const upload = multer();

router.route('/register')
    .post(
        validate(memberRegistrationValidationSchema),
        upload.fields([
            { name: 'aadhar', maxCount: 1 },
            { name: 'medical_certificate', maxCount: 1 }
        ]),
        MemberRegistration
    )

router.route('/initiate-payment').post(initiateNewMemberApplicantPayment)

export default router;