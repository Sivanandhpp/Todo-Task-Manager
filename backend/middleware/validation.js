const Joi = require('joi');

// Validation schema for creating a new task
const createTaskSchema = Joi.object({
    title: Joi.string()
        .trim()
        .max(200)
        .required()
        .messages({
            'string.empty': 'Task title is required',
            'string.max': 'Title cannot exceed 200 characters',
            'any.required': 'Task title is required'
        }),
    description: Joi.string()
        .trim()
        .max(1000)
        .allow('', null)
        .messages({
            'string.max': 'Description cannot exceed 1000 characters'
        }),
    status: Joi.string()
        .valid('pending', 'completed')
        .default('pending')
        .messages({
            'any.only': 'Status must be either pending or completed'
        }),
    priority: Joi.string()
        .valid('low', 'medium', 'high')
        .default('medium')
        .messages({
            'any.only': 'Priority must be low, medium, or high'
        }),
    dueDate: Joi.date()
        .allow(null)
        .messages({
            'date.base': 'Invalid due date format'
        })
});

// Validation schema for updating a task
const updateTaskSchema = Joi.object({
    title: Joi.string()
        .trim()
        .max(200)
        .messages({
            'string.max': 'Title cannot exceed 200 characters'
        }),
    description: Joi.string()
        .trim()
        .max(1000)
        .allow('', null)
        .messages({
            'string.max': 'Description cannot exceed 1000 characters'
        }),
    status: Joi.string()
        .valid('pending', 'completed')
        .messages({
            'any.only': 'Status must be either pending or completed'
        }),
    priority: Joi.string()
        .valid('low', 'medium', 'high')
        .messages({
            'any.only': 'Priority must be low, medium, or high'
        }),
    dueDate: Joi.date()
        .allow(null)
        .messages({
            'date.base': 'Invalid due date format'
        })
}).min(1); // At least one field must be provided for update

// Middleware to validate request body
const validateTask = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false, // Return all errors, not just the first one
            stripUnknown: true // Remove unknown fields
        });

        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));

            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors
            });
        }

        // Replace req.body with validated and sanitized data
        req.body = value;
        next();
    };
};

module.exports = {
    validateCreateTask: validateTask(createTaskSchema),
    validateUpdateTask: validateTask(updateTaskSchema)
};
