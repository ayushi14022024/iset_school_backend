const router = require("express").Router();
const serviceCntlr = require('../../../controller').adminServce
const validateToken = require('../../../middleware/adminAuthentication')
const multer = require('../../../helpers/multer/multer');


module.exports = () => {
    // service - manaagemet
    router.post("/addservice",validateToken,  multer.uploadFile().single('service_image'), serviceCntlr.add_admin_service);
    router.get("/getallservice",validateToken, serviceCntlr.get_admin_allservice);
    router.get("/getsingleservice/:_id",validateToken, serviceCntlr.get_admin_single_service);
    router.delete("/deleteService/:_id",validateToken, serviceCntlr.delete_admin_service);
    router.put('/updateservice/:_id',validateToken, multer.uploadFile().single('service_image'), serviceCntlr.update_admin_service);
    
    // service -feature management 
    router.post("/addServiceFeature", validateToken, multer.uploadFile().single('image'), serviceCntlr.addServiceFeature);
    router.put('/updateFeatureById/:id', validateToken,multer.uploadFile().single('image'), serviceCntlr.updateServiceFeature);
    router.get("/getServiceFeatureList/:id",validateToken, serviceCntlr.getServiceFeatureList);
    router.get("/getFeatureById/:id",validateToken, serviceCntlr.getFeatureById);
    router.delete("/deleteFeature/:id",validateToken, serviceCntlr.deleteServiceFeatureById);

    return router  
}