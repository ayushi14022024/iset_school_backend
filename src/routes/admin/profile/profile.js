const router = require("express").Router();
const adminCntlr = require('../../../controller').adminProfile
const validateToken = require('../../../middleware/adminAuthentication')
const validater = require('../../../validator/custom-middleware/validator');
const multer = require('../../../helpers/multer/multer');
const config = require('../../../config/constant')


module.exports = () => {
    router.get("/getProfile",validateToken, adminCntlr.getProfileDetail);
    router.put("/update-profile",validateToken,multer.uploadFile().single('profilePic'), adminCntlr.updateProfile);
    router.put("/change-password",validateToken, adminCntlr.changePassword);
    return router  
}