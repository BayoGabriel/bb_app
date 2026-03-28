import Joi from 'joi';

const manage_users_validation = {
  add_user: Joi.object({
    phoneNumber: Joi.string().length(11).required().messages({
      'string.empty': 'Phone Number is required',
      'string.length': 'Phone Number must be equal to 11 characters',
      'any.required': 'Phone Number is required',
    }),

    email: Joi.string()
      .email({ tlds: false })
      .optional()
      .allow(null, '') // ✅ allows empty or null email
      .messages({
        'string.email': 'Email must be a valid email address',
      }),
  }),
};

export default manage_users_validation;
