import Joi from 'joi';

export const memberRegistrationValidationSchema = Joi.object({
  title: Joi.string()
    .valid('Dr', 'Prof', 'Mr', 'Mrs', 'Ms')
    .required()
    .messages({
      'any.required': 'Title is required',
      'any.only': 'Invalid title value'
    }),

  Name: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .optional(),

  address: Joi.string()
    .trim()
    .max(255)
    .optional(),

  city: Joi.string()
    .trim()
    .max(100)
    .optional(),

  state: Joi.string()
    .trim()
    .max(100)
    .optional(),

  country: Joi.string()
    .trim()
    .max(100)
    .optional(),

  pinCode: Joi.string()
    .trim()
    .pattern(/^[0-9]{4,10}$/)
    .optional()
    .messages({
      'string.pattern.base': 'Invalid pin code'
    }),

  date_of_birth: Joi.date()
    .iso()
    .less('now')
    .optional()
    .messages({
      'date.format': 'date_of_birth must be in YYYY-MM-DD format',
      'date.less': 'date_of_birth must be in the past'
    }),

  qualifying_degree: Joi.string()
    .trim()
    .max(150)
    .optional(),

  post_graduate_degree: Joi.string()
    .trim()
    .max(150)
    .optional(),

  current_organization: Joi.string()
    .trim()
    .max(150)
    .optional(),

  phone: Joi.number()
    .integer()
    .min(1000000000)
    .max(9999999999)
    .required()
    .messages({
      'any.required': 'Phone number is required',
      'number.base': 'Phone number must be numeric',
      'number.min': 'Invalid phone number',
      'number.max': 'Invalid phone number'
    }),

  contact_email: Joi.string()
    .email()
    .lowercase()
    .required()
    .messages({
      'any.required': 'Email is required',
      'string.email': 'Invalid email address'
    }),

  present_appointment: Joi.string()
    .trim()
    .max(150)
    .optional(),

}).options({
  abortEarly: false,   // return all validation errors
  allowUnknown: true  // needed for multipart/form-data
});
