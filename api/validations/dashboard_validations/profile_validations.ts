import Joi from 'joi';

const profile_validation = {
  send_email_otp: Joi.object({
    email: Joi.string()
      .email({ tlds: false })
      .label('email')
      .messages({
        'string.empty': 'Email is required.',
        'string.email': 'Email must be a valid email.',
        'any.required': 'Email is required.',
      })
      .required(),
  }),

  otp_validation_checker: Joi.object({
    otp: Joi.string()
      .length(6)
      .messages({
        'string.empty': 'Email Otp is required',
        'string.length': 'Email Otp must be equal to 6 characters',
        'any.required': 'Email Otp is required.',
      })
      .required(),
  }),

  check_bvn_details: Joi.object({
    bvn: Joi.string()
      .messages({
        'string.empty': 'Bvn is required.',
        'any.required': 'Bvn is required.',
      })
      .required(),
    firstName: Joi.string()
      .messages({
        'string.empty': 'First Name is required.',
        'any.required': 'First Name is required.',
      })
      .required(),
    lastName: Joi.string()
      .messages({
        'string.empty': 'Last Name is required.',
        'any.required': 'Last Name is required.',
      })
      .required(),
  }),

  check_addres_details: Joi.object({
    street: Joi.string()
      .min(10)
      .max(100)
      .messages({
        'string.empty': 'Street is required.',
        'string.min': 'Street must be 10 characters or more.',
        'string.max': 'Street must be 100 characters long.',
        'any.required': 'Street is required.',
      })
      .required(),

    city: Joi.string()
      .min(3)
      .max(50)
      .messages({
        'string.empty': 'city is required.',
        'string.min': 'city must be 3 characters or more.',
        'string.max': 'city must be 50 characters long.',
        'any.required': 'city is required.',
      })
      .required(),

    state: Joi.string()
      .min(3)
      .max(50)
      .messages({
        'string.empty': 'state is required.',
        'string.min': 'state must be 3 characters or more.',
        'string.max': 'state must be 50 characters long.',
        'any.required': 'state is required.',
      })
      .required(),

    country: Joi.string()
      .min(3)
      .max(50)
      .messages({
        'string.empty': 'country is required.',
        'string.min': 'country must be 3 characters or more.',
        'string.max': 'country must be 50 characters long.',
        'any.required': 'country is required.',
      })
      .required(),

    postalCode: Joi.string()
      .min(3)
      .max(12)
      .messages({
        'string.empty': 'postalCode is required.',
        'string.min': 'postalCode must be 3 characters or more.',
        'string.max': 'postalCode must be 12 characters long.',
        'any.required': 'postalCode is required.',
      })
      .required(),
  }),

  check_document_details: Joi.object({
    NIN: Joi.string(),

    IDNumber: Joi.string()
      .min(3)
      .max(25)
      .messages({
        'string.empty': 'IDNumber is required.',
        'string.max': 'IDNumber must be 25 characters long.',
        'any.required': 'IDNumber is required.',
      })
      .required(),

    typeOfID: Joi.string().max(25),
  }),
};

export default profile_validation;
