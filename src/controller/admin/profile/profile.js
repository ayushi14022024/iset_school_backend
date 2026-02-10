'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const config = require("../../../config/environment");
const bcrypt = require("bcryptjs");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const multer = require('../../../helpers/multer/multer');
const adminModel = dbService.Admin;

let _comparePassword = (reqPassword, userPassword) => {
    console.log("\n\n\n\n reqPassword=",reqPassword,"\n\n\n\n\n userPassworduserPassword",userPassword);
      return new Promise((resolve, reject) => {
        //compare password with bcrypt method, password and hashed password both are required
        bcrypt.compare(reqPassword, userPassword, function (err, isMatch) {
          if (err) reject(err);
          resolve(isMatch);
        });
      });
    };


let _createHashPassword = async (password) => {
    let salt = config.bcrypt.saltValue;
    const saltpass = await bcrypt.genSalt(salt);
    // now we set user password to hashed password
    let hashedPassword = await bcrypt.hash(password, saltpass);
    return hashedPassword;
};    

module.exports = {

    getProfileDetail: async (req, res,next) => {
        try {
            log.info('Recieved request for ADMIN get profile:', req.admin.sub);
            let response = {} ;
            const query = {
                _id : req.admin.sub
            } 
            log.info("request received for get details of admin by ID ",req.admin.sub);
            const adminData = await adminModel.getAdminDetailsByQuery(query);
            if (!adminData) {
              throw new Error(" admin Account not found !")
            }
            response.data = adminData;
            response.msg = "admin details fetched successfully";
            sendResponse.success(res,response);
        } catch (err) {
            log.error('failed to get admin pofile with error::', err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));
        }
    },
    updateProfile: async (req, res,next) => {
        log.info('Recieved request for ADMIN update profile:', req.body);
        let responseData = {} ,imageUrl = '';
        try {
            if (req.file) {
                log.info('Image recieved ::',req.file)
                imageUrl = await multer.uploadFileToS3(req.file)
            }
            const  adminId = req.admin.sub
            let query = {
                first_name : req.body.first_name,
                last_name : req.body.last_name,
                mobile_no : req.body.mobile_no,
                profilePic : imageUrl ? imageUrl : req.body.profilePic,
            }
            const adminData = await adminModel.updateAdminDetailsById(adminId,query);
            if (!adminData) {
                throw new Error("admin Account can be not found or has been deleted !")
            }
            responseData.data = adminData;
            responseData.msg = 'Profile updated successfully';
            sendResponse.success(res,responseData);
        } catch (err) {
            log.error('failed to get user signup with error::', err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));
        }
    },
    changePassword: async (req, res,next) => {
        log.info('Recieved request for ADMIN change password:', req.body);
        let responseData = {};
        try {
            const query = {
                email : req.admin.email
            }
            const adminData = await adminModel.getAdminDetailsByQuery(query);
            if (!adminData) {
                next(httpErrors(404, { "apiStatus": "Failure", "msg": "admin Account not found !" }));
            }
            const check_password = await _comparePassword(req.body.curr_password, adminData.password)
            if (!check_password) {
                responseData.msg = `Invalid old password.`;
                return sendResponse.error(res, responseData);
            }
            const compareNewAndOld = await _comparePassword(req.body.new_password, adminData.password);
            if (compareNewAndOld) {
                responseData.msg = `New password must be different from old password.`;
                return sendResponse.error(res, responseData);
            }
            const queryObj  = {
                password : await _createHashPassword(req.body.new_password)
             }
             const updatedData = await adminModel.updateAdminDetailsById(req.admin.sub,queryObj);
             if (updatedData) {
                responseData.data = adminData;
                responseData.msg = 'Password changed successfully';
                sendResponse.success(res,responseData);
             }
            } catch (err) {
              log.error('failed to change password with error::', err);
              next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));
          }
      }
  
}