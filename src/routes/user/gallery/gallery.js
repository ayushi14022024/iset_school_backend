const router = require('express').Router();
const gallryCntlr = require('../../../controller').userGallery;
const validateToken = require('../../../middleware/userAuthtication');
const validator = require('../../../validator/custom-middleware/validator')



module.exports = () => {
    
    router.get('/getAllImages',validateToken, gallryCntlr.getAllImages);
    router.get('/getAllVideos',validateToken, gallryCntlr.getAllVideos);
    router.get('/getAllEvents',validateToken, gallryCntlr.getAllEvents);
    router.get('/getAllRecentEvents',  gallryCntlr.getRecent);

    return router
}