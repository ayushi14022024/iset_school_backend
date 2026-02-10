const router = require("express").Router();
const commomCntlr = require('../../../controller').adminDashboard
const validateToken = require('../../../middleware/adminAuthentication')
const validater = require('../../../validator/custom-middleware/validator');
const multer = require('../../../helpers/multer/multer');
const config = require('../../../config/constant')


module.exports = () => {
    router.get("/dashboardModuleCount",validateToken, commomCntlr.getDashboard);
    router.post("/addContent",validateToken, commomCntlr.addContent);
    router.get("/getContentList",validateToken, commomCntlr.getAllContent);
    router.get("/getContentById/:contentId",validateToken, commomCntlr.getContentById);
    router.put("/updateContentById/:contentId",validateToken, commomCntlr.updateContent);
    router.delete("/deleteContent/:contentId",validateToken, commomCntlr.deleteContent);
    return router  
}