import { Router } from "express";
import multer from "multer";

const router = Router()

import { createEvent, deleteEventById, getAllEvents, getEventById } from "../../controllers/admin/event.controller.js";

const upload = multer();

router.route('/').get(getAllEvents).post(upload.single('image'), createEvent);
router.route('/:eventId').get(getEventById).delete(deleteEventById);

export default router
