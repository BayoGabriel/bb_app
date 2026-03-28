import Joi from 'joi';

const profile_business_validation = {
  check_company_details: Joi.object({
    companyName: Joi.string()
      .messages({
        'string.empty': 'Company Name is required.',
        'any.required': 'Company Name is required.',
      })
      .required(),

    companyRegNo: Joi.string()
      .messages({
        'string.empty': 'Company Registration Number is required.',
        'any.required': 'Company Registration Number is required.',
      })
      .required(),

    companyEmail: Joi.string()
      .messages({
        'string.empty': 'Company Email is required.',
        'any.required': 'Company Email is required.',
      })
      .required(),

    companyPhoneNumber: Joi.string()
      .messages({
        'string.empty': 'Company Phone Number is required.',
        'any.required': 'Company Phone Number is required.',
      })
      .required(),
  }),

  check_company_address_details: Joi.object({
    street: Joi.string()
      .messages({
        'string.empty': 'street is required.',
        'any.required': 'street is required.',
      })
      .required(),

    city: Joi.string()
      .messages({
        'string.empty': 'city is required.',
        'any.required': 'city is required.',
      })
      .required(),

    state: Joi.string()
      .messages({
        'string.empty': 'state is required.',
        'any.required': 'state is required.',
      })
      .required(),

    postalCode: Joi.string()
      .messages({
        'string.empty': 'postalCode is required.',
        'any.required': 'postalCode is required.',
      })
      .required(),
  }),
};

export default profile_business_validation;
