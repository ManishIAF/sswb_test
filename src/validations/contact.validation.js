import Joi from 'joi';

export const contactValidationSchema = Joi.object({
    name:Joi.string().required().messages({
        'string.empty':'name is required',
        'any.required':'name is required',
    }),
    phone: Joi.number().strict().required().messages({
        'number.base': 'phone number must be numeric',
        'any.required': 'phone number is required',
    }),
    // reason is of type enum . must include valid function in future
    reason: Joi.string().required().messages({
        'string.empty':'reason is reqiored',
        'any.empty':'reason is required',
    }),
    message: Joi.string().required().messages({
        'string.empty':'message is reqiored',
        'any.empty':'message is required',
    })
});