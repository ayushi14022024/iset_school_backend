const router = require("express").Router();
const imageCntlr = require('../../../controller').adminImage
const validateToken = require('../../../middleware/adminAuthentication')
const validate = require('../../../validator/custom-middleware/validator');
const multer = require('../../../helpers/multer/multer');
const config = require('../../../config/constant')


module.exports = () => {
    router.post("/addImage", validateToken, multer.uploadFile().single('image'), imageCntlr.addImage);
    router.put("/updateImage/:imageId", validateToken, multer.uploadFile().single('image'), imageCntlr.updateImageById);
    router.get("/getImageList", validateToken, imageCntlr.getImageList);
    router.get("/getImageDetailsById/:imageId",validateToken, imageCntlr.getImageDetailById);
    router.delete("/deleteImage/:imageId",validateToken, imageCntlr.deleteImage);

    return router  
}