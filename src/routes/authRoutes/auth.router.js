import { Router } from 'express';
import { UserLoginController, UserSignupController } from '../../controllers/user.controller.js';

const router = Router();

import { validate } from '../../middleware/validate.js';
import { userValidationSchema } from '../../validations/user.validation.js';
import { sendOTP } from '../../controllers/auth/auth.controller.js';

router.route('/login').post(validate(userValidationSchema), UserLoginController);
router.route('/signup').post(UserSignupController);
router.route('/passwordChangeOTP').post(sendOTP);

export default router;