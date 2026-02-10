const router = require('express').Router();
const userCntlr = require('../../../controller').userProfile;
const validateToken = require('../../../middleware/userAuthtication');
const validator = require('../../../validator/custom-middleware/validator')



module.exports = () => {
    router.post('/addConsultaion', userCntlr.addConsultaion);
    return router
}