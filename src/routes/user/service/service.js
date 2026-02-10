const router = require("express").Router();
const serviceCntlr = require('../../../controller').userService;

module.exports = () => {
    // website service management
    router.get("/getWebsiteServices", serviceCntlr.getAllWebsiteServiceList);
    router.get("/getWebsiteServiceById/:id", serviceCntlr.getWebsiteServiceByID);


    // website service feature management
    router.get("/getServiceFeatureList",serviceCntlr.getServiceFeatureList);
    router.get("/getServiceFeatureList/:id",serviceCntlr.getServiceFeatureListById);
    return router  
}