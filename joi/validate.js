const Joi = require('joi');

const schema = Joi.object({
    name: Joi.string().min(3).required(),
    age: Joi.number().min(18).max(27).required(),
    mobile:Joi.number().required(),
    email: Joi.string().email().required(),
    mobile
});





module.exports = schema