const router = require('express').Router();
const userCntlr = require('../../../controller').userAuth;
const validator = require('../../../validator/custom-middleware/validator');


module.exports = () => {
    router.post('/signup', validator.validateUser, userCntlr.signup);
    router.post('/login', validator.validateUser, userCntlr.login);
    router.post('/forgot-password', userCntlr.forgotPassword);
    router.post('/reset-password', userCntlr.resetPassword);
    router.get('/verify-account/:token', userCntlr.verifyAccount);
   
    return router
}