import {Router} from 'express';
import { contactController } from '../controllers/contact.controller.js';

import { validate } from '../middleware/validate.js';
import { contactValidationSchema } from '../validations/contact.validation.js';

const router = Router();

router.route('/').post(validate(contactValidationSchema),contactController);

export default router;