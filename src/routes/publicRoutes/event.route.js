import { Router } from "express";

import { getAllEvents, getEventById } from "../../controllers/public/event.controller.js";

const router = Router();
router.route('/').get(getAllEvents);
router.route('/:eventId').get(getEventById);

export default router;