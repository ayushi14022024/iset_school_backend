const router = require("express").Router();
const cntlr = require('../../../controller').consultationController
const validateToken = require('../../../middleware/adminAuthentication')


module.exports = () => {

    router.get("/consultationList",validateToken, cntlr.getConsulatationList);
    router.get("/getConltationdetailById/:id",validateToken, cntlr.consulatationDetailsById);
    router.delete("/deleteConsultationById/:id",validateToken, cntlr.deleteConsultation);



    // contact - manaagemet
    router.get("/getContactList",validateToken, cntlr.getContactList);
    router.get("/getContactById/:contactId",validateToken, cntlr.getContactById);
    router.delete("/delete/ContactRequestById/:id",validateToken, cntlr.deleteContactRequestById);

    return router
}