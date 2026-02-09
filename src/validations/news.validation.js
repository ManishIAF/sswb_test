import Joi from 'joi';

// Validation schema for creating news
export const createNewsSchema = Joi.object({
    image: Joi.string()
        .uri()
        .required()
        .messages({
            'string.empty': 'Image URL is required',
            'string.uri': 'Image must be a valid URL',
            'any.required': 'Image is required'
        }),

    title: Joi.string()
        .min(5)
        .max(200)
        .trim()
        .required()
        .messages({
            'string.empty': 'Title is required',
            'string.min': 'Title must be at least 5 characters long',
            'string.max': 'Title cannot exceed 200 characters',
            'any.required': 'Title is required'
        }),

    description: Joi.string()
        .min(10)
        .max(5000)
        .trim()
        .required()
        .messages({
            'string.empty': 'Description is required',
            'string.min': 'Description must be at least 10 characters long',
            'string.max': 'Description cannot exceed 5000 characters',
            'any.required': 'Description is required'
        }),

    publisher: Joi.string()
        .min(2)
        .max(100)
        .trim()
        .required()
        .messages({
            'string.empty': 'Publisher is required',
            'string.min': 'Publisher must be at least 2 characters long',
            'string.max': 'Publisher cannot exceed 100 characters',
            'any.required': 'Publisher is required'
        }),

    // category: Joi.string()
    //   .valid(
    //     'politics',
    //     'business',
    //     'technology',
    //     'sports',
    //     'entertainment',
    //     'health',
    //     'science',
    //     'world',
    //     'local',
    //     'other'
    //   )
    //   .required()
    //   .messages({
    //     'string.empty': 'Category is required',
    //     'any.only': 'Category must be one of: politics, business, technology, sports, entertainment, health, science, world, local, other',
    //     'any.required': 'Category is required'
    //   }),

    link: Joi.string()
        .uri()
        // .required()
        .messages({
            'string.empty': 'Link is required',
            'string.uri': 'Link must be a valid URL',
            'any.required': 'Link is required'
        })
});

// Validation schema for updating news (all fields optional)
export const updateNewsSchema = Joi.object({
    image: Joi.string()
        .uri()
        .messages({
            'string.uri': 'Image must be a valid URL'
        }),

    title: Joi.string()
        .min(5)
        .max(200)
        .trim()
        .messages({
            'string.min': 'Title must be at least 5 characters long',
            'string.max': 'Title cannot exceed 200 characters'
        }),

    description: Joi.string()
        .min(10)
        .max(5000)
        .trim()
        .messages({
            'string.min': 'Description must be at least 10 characters long',
            'string.max': 'Description cannot exceed 5000 characters'
        }),

    publisher: Joi.string()
        .min(2)
        .max(100)
        .trim()
        .messages({
            'string.min': 'Publisher must be at least 2 characters long',
            'string.max': 'Publisher cannot exceed 100 characters'
        }),

    // category: Joi.string()
    //   .valid(
    //     'politics',
    //     'business',
    //     'technology',
    //     'sports',
    //     'entertainment',
    //     'health',
    //     'science',
    //     'world',
    //     'local',
    //     'other'
    //   )
    //   .messages({
    //     'any.only': 'Category must be one of: politics, business, technology, sports, entertainment, health, science, world, local, other'
    //   }),

    link: Joi.string()
        .uri()
        .messages({
            'string.uri': 'Link must be a valid URL'
        })
}).min(1).messages({
    'object.min': 'At least one field must be provided for update'
});

