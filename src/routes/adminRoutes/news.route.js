import { Router } from "express";
import multer from "multer";

import { validate } from "../../middleware/validate.js";

import { createNewsSchema, updateNewsSchema } from "../../validations/news.validation.js";

import { createNews, updateNews, deleteNews } from "../../controllers/admin/news.controller.js";

const upload = multer();
const router = Router();

router.route('/').post(validate(createNewsSchema), upload.single('image'), createNews)
router.route('/:id').patch(validate(updateNewsSchema), upload.single('image'), updateNews).delete(deleteNews)

export default router;