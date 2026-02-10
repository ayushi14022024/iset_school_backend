const router = require("express").Router();
const videoCntlr = require('../../../controller').adminVideo
const validateToken = require('../../../middleware/adminAuthentication');
const validator = require('../../../validator/custom-middleware/validator')
const multer = require('../../../helpers/multer/multer')


module.exports = () => {
    router.post("/addVideos",validateToken,multer.uploadFile().single('video'),videoCntlr.addVideo );
    router.get("/getVideoDetailsById/:videoId",validateToken, videoCntlr.getVideoDetailById);
    router.get("/getAllVideos",validateToken, videoCntlr.getAllVideos);
    router.put("/updateVideo/:videoId",validateToken,multer.uploadFile().single('video'), videoCntlr.updateVideoById);
    router.delete("/deleteVideo/:videoId",validateToken, videoCntlr.deleteVideo);

    return router  
}