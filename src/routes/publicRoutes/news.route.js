import { Router } from "express";

import { getAllNews, getNewsById } from "../../controllers/admin/news.controller.js";

const router = Router();
router.route('/').get(getAllNews)
router.route('/:id').get(getNewsById)

export default router;