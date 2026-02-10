'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("userProfileController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const blogModel = dbService.Blogs;
const consultationModel = dbService.Consultation;

module.exports = {

    addBlogs: async (req, res, next) => {
        log.info('Recieved request for User Signup:', req.body);
        let responseData = {};
        try {
            let obj = {
                user_email: req.body.user_email
            }
            let checkEmail = await userDbHandler.getUserDetailsByQuery(obj);
            if (checkEmail) {
                throw new Error("user Email already exist !")
            }
            let userData = {
                user_name: req.body.user_name,
                mobile_no: req.body.mobile_no,
                user_email: req.body.user_email,
                user_password: req.body.user_password,
                agreedToTerms: req.body.agreedToTerms
            }
            let created_user = await userDbHandler.createUser(userData);
            log.info('User created in the database collection', created_user);
    } catch (err) {
        log.error('failed to signup with error::', err);
        return sendResponse.error(res, err);
    }
  }
}