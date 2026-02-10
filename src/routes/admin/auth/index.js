const router = require("express").Router();
const adminCntlr = require('../../../controller').adminAuth
const validate = require('../../../validator/custom-middleware/validator')


module.exports = () => {
    router.post("/admin-login",validate.validateAdmin, adminCntlr.login );
    router.post("/forgot-password", adminCntlr.forgotPassword );
    router.post("/verify-otp", adminCntlr.verifyOtp);
    router.post("/resend-otp", adminCntlr.resendOtp );
    router.post("/reset-password", adminCntlr.resetPassword );

    

    return router  
}