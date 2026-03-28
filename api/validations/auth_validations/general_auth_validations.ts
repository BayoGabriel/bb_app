import Joi from 'joi';

const general_auth_validation = {
  check_user_exist: Joi.object({
    phoneNumber: Joi.string()
      .min(10)
      .max(11)
      .messages({
        'string.empty': 'Phone Number is required',
        'string.min': 'Phone Number must be at least 10 digits',
        'string.max': 'Phone Number must not exceed 11 digits',
        'any.required': 'Phone Number is required.',
      })
      .required(),
  }),
  phone_otp_validation_checker: Joi.object({
    otpPhone: Joi.string()
      .length(6)
      .messages({
        'string.empty': 'Phone Number is required',
        'string.length': 'Phone Number must be equal to 6 characters',
        'any.required': 'Phone Number is required.',
      })
      .required(),
  }),

  otp_validation_checker: Joi.object({
    otp: Joi.string()
      .length(6)
      .messages({
        'string.empty': 'OTP is required',
        'string.length': 'OTP must be equal to 6 characters',
        'any.required': 'OTP is required.',
      })
      .required(),
  }),
};

export default general_auth_validation;
