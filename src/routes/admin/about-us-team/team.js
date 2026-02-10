const router = require("express").Router();
const teamCntlr = require('../../../controller').aboutUs_team
const validateToken = require('../../../middleware/adminAuthentication');
const validator = require('../../../validator/custom-middleware/validator');
const multer = require('../../../helpers/multer/multer');


module.exports = () => {
    router.post("/addMember", validateToken,validateToken, multer.uploadFile().single('member_img'), teamCntlr.createMember);
    router.get("/getMemberList", validateToken, teamCntlr.getMmberList);
    router.get("/getMemberDetailsById/:memberId", validateToken, teamCntlr.getMmberDataById);
    router.put("/updateMember/:memberId", validateToken, multer.uploadFile().single('member_img'), teamCntlr.updateMmberData);
    router.delete("/deleteMember/:memberId", validateToken, teamCntlr.deleteMmberData);

    return router
}