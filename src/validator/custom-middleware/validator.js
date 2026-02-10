// userValidationMiddleware.js
const Ajv = require('ajv');
const ajv = new Ajv({ allErrors: true });
require('ajv-formats')(ajv);
const uservalidation = require('../schemas/user');
const adminvalidation = require('../schemas/admin');
const photovalidation= require('../schemas/photo')

const validateUser = (req, res, next) => {
  const isValid = ajv.validate(uservalidation.userPostSchema, req.body);
  if (!isValid) {
    const validationErrors = ajv.errors;
    const emailError = validationErrors.find(error => error.instancePath === '/user_email' && error.keyword === 'pattern',);      // Custom response for email validation error
    if (emailError) {
      return res.status(400).json({ error: 'Invalid email format.' });
    }
    return res.status(400).json({ error: 'Invalid data format' , message : validationErrors });    // Handle other validation errors here if needed
  }
  next();
}

const validateAdmin = (req, res, next) => {
  const isValid = ajv.validate(adminvalidation.adminPostSchema, req.body);
  if (!isValid) {
    const validationErrors = ajv.errors;
    const emailError = validationErrors.find(error => error.instancePath === '/email' && error.keyword === 'pattern',);      // Custom response for email validation error
    if (emailError) {
      return res.status(400).json({ error: 'Invalid email format.' });
    }
    return res.status(400).json({ error: 'Invalid data format' , message : validationErrors });    // Handle other validation errors here if needed
  }
  next();
}

const validatePhoto = (req, res, next) => {
  const validate = ajv.compile(photovalidation.PhotoSchema);
  const isValid = validate(req.body);
  if (isValid) {
    next();                   // Proceed to the next middleware or route handler
  } else {
    const errors = validate.errors.map((err) => ({
      field: err.dataPath,
      message: err.message
    }));
    res.status(400).json({ errors });
  }
};


module.exports = {
    validateUser,
    validateAdmin,
    validatePhoto
  };
  
