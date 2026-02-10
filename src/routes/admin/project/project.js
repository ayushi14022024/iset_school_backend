const router = require("express").Router();
const prjtCntlr = require('../../../controller').adminProject
const validateToken = require('../../../middleware/adminAuthentication')
const validater = require('../../../validator/custom-middleware/validator');
const multer = require('../../../helpers/multer/multer');
const config = require('../../../config/constant')
const multerService = require('../../../helpers/multer/mymulter');
module.exports = () => {
   
    router.post("/addProject",
    validateToken,
    multerService.uploadFile(["images","pressAssts","marketing_videos","prjct_img"]).fields([
        { name: 'images', maxCount: 10 },
        { name: 'pressAssts', maxCount: 10 },
        { name: 'marketing_videos', maxCount: 10 },
        { name: 'prjct_img', maxCount: 1 }
    ]),
    prjtCntlr.addProject
);




    router.get("/getProjectList",validateToken, prjtCntlr.getAllProjects);
    router.get("/projectDetailById/:prjctId",validateToken, prjtCntlr.getProjectDetailsById);
    // router.put("/updateProjectById/:prjctId",validateToken,multer.uploadFile().single('prjct_img'), prjtCntlr.updateProjectById);
    router.put("/updateProjectById/:prjctId",
    validateToken,
    multerService.uploadFile(["images","pressAssts","marketing_videos","prjct_img"]).fields([
        { name: 'images', maxCount: 10 },
        { name: 'pressAssts', maxCount: 10 },
        { name: 'marketing_videos', maxCount: 10 },
        { name: 'prjct_img', maxCount: 1 }
    ]),
     prjtCntlr.updateProjectById
     );


    router.delete("/deleteProject/:prjctId", prjtCntlr.deleteProjectById);
    return router  
}