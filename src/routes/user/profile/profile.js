const router = require('express').Router();
const userCntlr = require('../../../controller').userProfile;
const validateToken = require('../../../middleware/userAuthtication');
const validator = require('../../../validator/custom-middleware/validator')



module.exports = () => {
    router.get('/getdetails',validateToken, userCntlr.userDetail);
    router.put('/updateProfile',validateToken, userCntlr.updateProfile);
    router.post('/changePassword',validateToken, userCntlr.changePassword);
    router.get('/myEventsdetails',validateToken, userCntlr.userBookedEvents);
    return router
}