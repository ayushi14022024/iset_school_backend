'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const config = require('../../../config/environment');
const dbService = require("../../../dataBase/db-services");
const bcrypt = require("bcryptjs");
const httpErrors = require('http-errors');
const templates = require("../../../utils/templates/template");
const emailService = require("../../../helpers/sendEmail");
const jwtService = require("../../../helpers/jwt");
const responseHelper = require("../../../helpers/customResponse");
const adminModel = dbService.Admin;
const verifcnModel = dbService.Verification;


/** PRIVATE FUNCTIONS  **/
/**
 * Method to Compare password
 */
let _comparePassword = (reqPassword, userPassword) => {
    return new Promise((resolve, reject) => {
      //compare password with bcrypt method, password and hashed password both are required
      bcrypt.compare(reqPassword, userPassword, function (err, isMatch) {
        if (err) reject(err);
        resolve(isMatch);
      });
    });
  };
  
  // Method to create hash password on update
  let _createHashPassword = async (password) => {
    let salt = config.bcrypt.saltValue;
    const saltpass = await bcrypt.genSalt(salt);
    // now we set user password to hashed password
    let hashedPassword = await bcrypt.hash(password, saltpass);
    return hashedPassword;
  };
  
  /**
 * Method to generate jwt token
 */
  let _generateVerificationToken = (tokenData, verification_type) => {
    //create a new instance for jwt service
    let tokenService = new jwtService();
    let token = tokenService.createJwtVerificationToken(tokenData, verification_type);
    return token;
  };
  /**
   * Method to generate jwt token
   */
  let _generateAdminToken = (tokenData) => {
    //create a new instance for jwt service
    let tokenService = new jwtService();
    let token = tokenService.createJwtAdminAuthenticationToken(tokenData);
    return token;
  };
  
  let _encryptPassword = (password) => {
    let salt = config.bcrypt.saltValue;
    // generate a salt
    return new Promise((resolve, reject) => {
      bcrypt.genSalt(salt, function (err, salt) {
        if (err) reject(err);
        // hash the password with new salt
        bcrypt.hash(password, salt, function (err, hash) {
          if (err) reject(err);
          // override the plain password with the hashed one
          resolve(hash);
        });
      });
    });
  };

  module.exports = {
    login: async (req, res, next) => {
        let reqObj = req.body;
        console.log(reqObj,"reqObj...........");
        log.info("Recieved request for Admin Login:", req.body);
        let responseData = {};
        try {
          const emails = ["amangupta@yopmail.com","adarsh123@yopmail.com", "adminisetschool@yopmail.com", "admin@isetSchool.help.com","ayushirocks2014@gmail.com"];
          const query = { email: req.body.email };
          const adminData = await adminModel.getAdminDetailsByQuery(query);  
          console.log(adminData,"adminData........");             //check if admin email is present in the database, then only login request will process
          if(!adminData) {
            responseData.msg = 'Admin does not exist.'
            return responseHelper.error(res, responseData)
          }
          if(adminData?.deleted){
            responseData.msg = 'Credentials does not match with our records.'
            return responseHelper.error(res, responseData)
          }
          if (adminData) {
            log.info("Admin login found", adminData);
            let isPasswordMatch = await _comparePassword(req.body.password, adminData.password);
            if (!isPasswordMatch) {
              // next(httpErrors(400, 'Either email or password is wrong.'));
              responseData.msg = 'Either email or password is wrong.'
              return responseHelper.error(res, responseData)
            }
            let tokenData = {                     //patch token data obj
              sub: adminData._id,
              email: adminData.email,
              access_level: adminData.access_level,
              firebase_id: adminData.firebase_id,
              first_name: adminData.name,
              last_name: adminData.sur_name,
              avatar: adminData.profile_image,
            };

            adminData.last_login = new Date();
            await adminData.save();
            const jwtToken = _generateAdminToken(tokenData);
            responseData.msg = "Login Successfully.";
            responseData.data = {
              authToken: jwtToken,
              email: adminData.email,
              Id: adminData._id,
            };
            return responseHelper.success(res, responseData);
          } else if (emails.includes(req.body.email)) {
            req.body.last_login = new Date();
            let newAdmin = await adminModel.createAdmin(reqObj);
            log.info("new admin login created", newAdmin);
            let tokenData = {                                 //patch token data obj
              sub: newAdmin._id,
              email: newAdmin.email,
              access_level: newAdmin.access_level,
              firebase_id: newAdmin.firebase_id,
              first_name: newAdmin.name,
              last_name: newAdmin.sur_name,
            };
    
            let jwtToken = _generateAdminToken(tokenData);
            responseData.msg = "Login Successfully.";
            responseData.data = { authToken: jwtToken, email: newAdmin.email };
            return responseHelper.success(res, responseData);
          }
          // next(httpErrors(400, 'Either email or password is wrong.'));
          responseData.msg =  'Either email or password is wrong.'
          return responseHelper.error(res, responseData)
        } catch (err) {
          log.error("failed to get admin login with error::", err);
          // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));
          responseData.msg =  "failed to get admin login"
          return responseHelper.error(res, responseData)
        }
      },

      forgotPassword: async(req, res,next) => {
        log.info('Recieved request for User forgot password:', req.body);
        let response = {};
        try {
            const query = {
                email: req.body.email,
            };
            const adminData = await adminModel.getAdminDetailsByQuery(query);
            if (!adminData) {
                log.error(' email does not exist for forget password request');
                throw new Error("Either email or password is wrong")
            }
            let tokenData = {
              email: adminData.email
            };
            const verificationType = 'password';
            //generate password verification token
            const passwordResetToken = _generateVerificationToken(tokenData, verificationType);
            const otpCode = Math.floor(1000 + Math.random() * 9000);
            const templateBody = {
                type: verificationType,
                name: adminData.email,
                otp: otpCode
            };
            const emailBody = {
                recipientsAddress: adminData.email,
                subject: 'OTP to update password',
                body: templates.otpVerification(templateBody)
            };
            const otpEmail = await emailService.sendEmail(emailBody);
            if (!otpEmail) {
                log.info('error occured while sending otp mail');
                throw new Error('error occured while sending otp mail');
            }
            log.info('otp mail sent successfully');
            const otpQuery = {                              //check if user already have forgot password request data in verification collection
                verification_type: verificationType,
                email: req.body.email,
                token: passwordResetToken,
                otp :  otpCode,
                role : 'admin',
            };

            const otpInfo = await verifcnModel.createVerficn(otpQuery); 
            if (!otpInfo) {
                log.info('error occured while creating otp');
                throw new Error('error occured while sending otp');
            }
            response.data =  { authToken: passwordResetToken, email: otpInfo.email };
            response.msg = 'Otp Sent successfully for password reset please check your mail';
            return responseHelper.success(res, response);
        } catch (err) {
            log.error('failed to process forget password request with error::', err);
            // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
            response.msg =  'failed to process forget password request'
            return responseHelper.error(res, response)
        }
    },

    verifyOtp: async(req, res,next) => {
      let response = {};
      try {
        const query = {
          email: req.body.email,
        };
        let otp = Number(req.body.otp)
        const otpInfo = await verifcnModel.getVerficnDetailsByQuery(query);
        if (!otpInfo) {
          log.info('otpInfo  not found');
          throw new Error("otpInfo  not found")
        }
        log.info('otpInfo found successfully',otpInfo);
        if(otpInfo[0].otp === otp) {
          log.info('otp verified successfully');
          response.data = otpInfo.email
          response.msg = 'Otp verified successfully';
          return responseHelper.success(res, response);                 
        } else {
          throw new Error("OTP is incorrect.")          //check if user already have forgot password request data in verification collection
        }                     
    }catch(err) {
      log.error('failed to process forget password request with error::', err);
      // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
      response.msg =  'failed to process forget password request'
      return responseHelper.error(res, response)
    }
    },  

    resendOtp: async(req, res,next) => {
      let response = {};
      try {
        const query = {
          email: req.body.email,
        };
        const adminData = await adminModel.getAdminDetailsByQuery(query);
        if (!adminData) {
            log.error(' email does not exist for forget password request');
            throw new Error("Either email or password is wrong")
        }
        let tokenData = {
          email: adminData.email
        };
        const verificationType = 'password';
        const passwordResetToken = _generateVerificationToken(tokenData, verificationType);     //generate password verification token
        const otpCode = Math.floor(1000 + Math.random() * 9000);
            const templateBody = {
                type: verificationType,
                name: req.body.email,
                otp: otpCode
            };
            const emailBody = {
                recipientsAddress: adminData.email,
                subject: 'OTP update password',
                body: templates.otpVerification(templateBody)
            };
            const otpEmail = await emailService.sendEmail(emailBody);
            if (!otpEmail) {
                log.info('error occured while sending otp mail');
                throw new Error('error occured while sending otp mail');
            }
            log.info('otp mail sent successfully');
            const otpQuery = {                              //check if user already have forgot password request data in verification collection
                verification_type: verificationType,
                email: req.body.email,
                token: passwordResetToken,
                otp :  otpCode,
                role : 'admin',
            };

            const otpInfo = await verifcnModel.createVerficn(otpQuery); 
            if (!otpInfo) {
                log.info('error occured while creating otp');
                throw new Error('error occured while sending otp');
            }
            response.data =  { authToken: passwordResetToken, email: otpInfo.email };
            response.msg = 'Otp Sent successfully for password reset please check your mail';
            return responseHelper.success(res, response);
    } catch(err) {
      log.error('failed to process forget password request with error::', err);
      next( err);
    }
  },

    resetPassword: async (req, res,next) => {
      let reqBody = req.body;
      log.info('Recieved request for password reset====>:', reqBody);
      let newPassword = req.body.password;
      let responseData = {};
      try {
          let query = {
              email: req.body.email,
              verification_type: 'password'
          };
          const passwordInfo = await verifcnModel.getVerficnDetailsByQuery(query);
          if (passwordInfo.length === 0) {
              log.error('Invalid password reset token:');
              responseData.msg = 'Invalid Password reset request or token expired';
              return responseHelper.error(res, responseData);
          }
          log.info("tokenInfo", passwordInfo);
          const obj = {
              email: passwordInfo[0].email
          }
          const adminDetail = await adminModel.getAdminDetailsById(obj);
          const comparePassword = await _comparePassword(newPassword, adminDetail.password);
          console.log("compare_password===>", comparePassword);
          if (comparePassword) {
              log.error('Use old password:', newPassword);
              responseData.msg = 'New password can not be same as old password';
              return responseHelper.error(res, responseData);
          }
          const encryptedPassword = await _encryptPassword(newPassword);
          const updateAdminQuery = {
              password: encryptedPassword
          };
          const updatedAdmin = await adminModel.updateAdminDetailsById(adminDetail._id, updateAdminQuery);

          if (!updatedAdmin) {
              log.error('failed to reset admin password', updatedAdmin);
              responseData.msg = 'failed to updatedAdmin reset password';
              return responseHelper.error(res, responseData);
          }
          //delete the password token from db;
          const removedTokenInfo = await verifcnModel.deleteVerficnById(passwordInfo._id);
          log.info('password verification token has been removed::', removedTokenInfo);
          responseData.msg = 'Password updated successfully! Please Login to continue';
          return responseHelper.success(res, responseData);
      } catch (err) {
        log.error('failed to process forget password request with error::', err);
        // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        responseData.msg =  'failed to process reset password request'
        return responseHelper.error(res, responseData)
      }
  },

  }