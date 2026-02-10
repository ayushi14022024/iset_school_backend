const router = require("express").Router();
const userCntlr = require('../../../controller').adminUser
const validateToken = require('../../../middleware/adminAuthentication');
const validator = require('../../../validator/custom-middleware/validator')


module.exports = () => {
    router.post("/createUser", validateToken, userCntlr.createUser);
    router.get("/getAllusers", validateToken, userCntlr.getAllUsers);
    router.get("/getUserDetailsByID/:userId", validateToken, userCntlr.getUserDetailsById);
    router.put("/update-user/:userId", validateToken, userCntlr.updateUserByID);
    router.patch("/blockUser/:userId/:status", validateToken, userCntlr.changeUserStatus);
    router.delete("/deleteUser/:userId", validateToken, userCntlr.deleteUserByID);

    return router
}