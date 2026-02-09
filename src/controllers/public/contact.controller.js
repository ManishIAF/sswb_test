import { contactService } from "../services/contact.service.js";
import AppError from "../utils/appError.js";

const contactController = async (req, res, next) => {
    try {

        const { name, phone, reason, message } = req.body

        if (!name || !phone || !reason || !message) {
            throw new AppError('require email , name and message', 400);
        }

        const contact = await contactService(name, phone, reason, message);

        return res.status(201).json({
            success: true,
            message: 'message delivered successfully...',
            data: {
                contact_id: contact?._id
            }
        });

    } catch (error) {
        next(error)
    }
}

export { contactController }