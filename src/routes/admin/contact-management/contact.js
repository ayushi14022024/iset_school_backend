const router = require("express").Router();
const commomCntlr = require('../../../controller').adminDashboard
const validateToken = require('../../../middleware/adminAuthentication')
const validater = require('../../../validator/custom-middleware/validator');
const multer = require('../../../helpers/multer/multer');
const config = require('../../../config/constant')


module.exports = () => {

    router.get("/getContactList",validateToken, commomCntlr.getContactList);
    router.get("/getContactById/:contctId",validateToken, commomCntlr.getContactdetails);
}