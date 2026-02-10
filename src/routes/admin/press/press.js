const router = require('express').Router();
const pressCntlr = require('../../../controller').adminPress;
const validateToken = require('../../../middleware/adminAuthentication');
const multer = require('../../../helpers/multer/multer');

const validator = require('../../../validator/custom-middleware/validator')



module.exports = () => {
    router.post('/addPressData',validateToken,multer.uploadFile().single('pressAssts'), pressCntlr.addPressData);
    router.get("/getPressDataById/:pressId",validateToken, pressCntlr.getPressDataById);
    router.put("/updatePress/:pressId", validateToken, multer.uploadFile().single('pressAssts'), pressCntlr.updatePressData);
    router.get("/getPressList", validateToken, pressCntlr.getPressList);
    router.delete("/deletePress/:pressId",validateToken, pressCntlr.deletePressData);
    return router
}   