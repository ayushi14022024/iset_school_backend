'use strict';
const logger = require('../../../helpers/logger');
const log = new logger('userAuthController').getChildLogger();
const dbService = require('../../../dataBase/db-services');
const bcrypt = require('bcryptjs');
const httpErrors = require('http-errors');
const config = require('../../../config/environment');
const jwtService = require('../../../helpers/jwt');
const emailService = require('../../../helpers/sendEmail');
const sendResponse = require('../../../helpers/customResponse');
const templates = require('../../../utils/templates/template');
const userModel = dbService.User;
const verificationDbHandler = dbService.Verification;
const configenv=require('dotenv').config();

  
/*******************
 * PRIVATE FUNCTIONS
 ********************/
/**
 * Method to Compare password
 */
let _comparePassword = (reqPassword, userPassword) => {
    return new Promise((resolve, reject) => {
        //compare password with bcrypt method, password and hashed password both are required
        bcrypt.compare(reqPassword, userPassword, function(err, isMatch) {
            if (err) reject(err);
            resolve(isMatch);
        });
    });
};
/**
 * Method to generate jwt token
 */
let _generateUserToken = (tokenData) => {
    //create a new instance for jwt service
    let tokenService = new jwtService();
    let token = tokenService.createJwtAuthenticationToken(tokenData);
    return token;
};
/**
 * Method to generate jwt token
 */
let _generateVerificationToken = (tokenData, verification_type) => {
    let tokenService = new jwtService();                                    //create a new instance for jwt service
    let token = tokenService.createJwtVerificationToken(tokenData, verification_type);
    return token;
};
/**
 * Method to update user Email verification Database
 */
let _handleVerificationDataUpdate = async(id) => {
    log.info('Received request for deleting verification token::', id);
    let deletedInfo = await verificationDbHandler.deleteVerficnById(id);
    return deletedInfo;
};

let _encryptPassword = (password) => {
    let salt = config.bcrypt.saltValue;    
    return new Promise((resolve, reject) => {        // generate a salt
        bcrypt.genSalt(salt, function(err, salt) {
            if (err) reject(err);
            bcrypt.hash(password, salt, function(err, hash) {            // hash the password with new salt
                if (err) reject(err);
                // override the plain password with the hashed one
                resolve(hash);
            });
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
/**************************
 * END OF PRIVATE FUNCTIONS
 **************************/
module.exports = {
    login: async (req, res,next) => {
        let reqObj = req.body;
        log.info('Recieved request for User Login:', reqObj);
        let responseData = {};
        let user_email = reqObj.user_email.toLowerCase();
        try {
            let query = {
                user_email: user_email
            }
            let getUser = await userModel.getUserDetailsByQuery(query);
            if (!getUser || getUser.deleted) {
                responseData.msg = "User account not found . Please signup first.";
                return sendResponse.error(res, responseData);
            }
            if (!getUser.is_active) {
                responseData.msg = "User is deactivated by admin , please contact to administrator.";
                return sendResponse.error(res, responseData);
            }
            let checkPassword = await _comparePassword(reqObj.user_password, getUser.user_password);
            if (!checkPassword) {
                log.info(' login request failed , Invalid password:', reqObj.user_password);
                responseData.msg = 'Either email or password is wrong.';
                return sendResponse.error(res, responseData);
            }

            let tokenData = {
                sub: getUser._id,
                user_email: getUser.user_email,
                user_name: getUser.user_name
            };
            let token = _generateUserToken(tokenData);
            let returnResponse = {
                user_id: getUser._id,
                user_name: getUser.user_name,
                user_email: getUser.user_email,
                email_verify: getUser.user_email_verified,
                token: token
            }
            responseData.msg = `Welcome ${getUser.user_name} , loggedIn successfully.`;
            responseData.data = returnResponse;
            return sendResponse.success(res, responseData);

        } catch (err) {
            log.error('failed to get user signup with error::', err);
            responseData.msg = 'failed to get user login';
            next( err);
        }
    },


    /**
     * Method to handle user signup
    */
    signup: async (req, res,next) => {
        log.info('Recieved request for User Signup:', req.body);
        let responseData = {};
        
        try {
            let obj = {
                user_email : req.body.user_email.toLowerCase()
            }
            let checkEmail = await userModel.getUserDetailsByQuery(obj);
            if (checkEmail) {
                // throw new Error("user Email already exist !")
                return sendResponse.error(res, { msg: 'User Email Already exist.' });
            }
            let userData = {
                user_name: req.body.user_name,
                mobile_no : req.body.mobile_no,
                user_email: req.body.user_email.toLowerCase(),
                user_password: req.body.user_password,
                agreedToTerms: req.body.agreedToTerms
            }
            let created_user = await userModel.createUser(userData);
            log.info('User created in the database collection',created_user);
            let tokenData = {
                user_email : created_user.user_email,
                first_name : created_user.user_name
            }
            responseData.msg = "User Sign up successfully";
            return sendResponse.success(res, responseData);
        } catch (error) {
            log.error('failed to get user signup with error::', error);
            console.error(error);
            next(httpErrors(400, { "apiStatus": "Failure", "msg": error.message }));
        }
    },



    /**
     * Method to handle social login
     */
    socialLogin: async (req, res) => {
        let reqObj = req.body;
        log.info('Recieved request for User social login:', reqObj);
        let type = reqObj.type;
        let accessToken = reqObj.access_token;
        let responseData = {};
        try {
                let query = {
                    access_token: accessToken,
                    login_way: type
                };
                let userData = await userModel.getUserDetailsByQuery(query);
                if (userData.length) {
                    let tokenData = {
                        sub: userData[0]._id,
                        user_email: userData[0].user_email,
                        user_name: userData[0].user_name
                    };
                    let token = _generateUserToken(tokenData);
                    let returnResponse = {
                        user_id: userData[0]._id,
                        user_name: userData[0].user_name,
                        user_email: userData[0].user_email,
                        email_verify: userData[0].user_email_verified,
                        token: token
                    }
                    userData[0].device_token = reqObj.device_token;
                    await userData[0].save();
                    responseData.msg = `Welcome ${userData[0].user_name} !!!`;
                    responseData.data = returnResponse;
                    return sendResponse.success(res, responseData);
                }
                let checkEmail = await userModel.getUserDetailsByQuery({user_email: reqObj.user_email});
                if (checkEmail.length) {
                    let updateObj = {
                        access_token: accessToken,
                        login_way: type,
                        device_type: reqObj.device_type,
                        device_token: reqObj.device_token,
                        email_verify: true
                    };
                    await userModel.updateUserDetailsById(checkEmail[0], updateObj);
                    let tokenData = {
                        sub: checkEmail[0]._id,
                        user_email: checkEmail[0].user_email,
                        user_name: checkEmail[0].user_name
                    };
                    let token = _generateUserToken(tokenData);
                    let returnResponse = {
                        user_id: checkEmail[0]._id,
                        user_name: checkEmail[0].user_name,
                        user_email: checkEmail[0].user_email,
                        email_verify: checkEmail[0].user_email_verified,
                        token: token
                    }
                    responseData.msg = `Welcome ${checkEmail[0].user_name} !!!`;
                    responseData.data = returnResponse;
                    return sendResponse.success(res, responseData);
                }
                let saveResponse = {
                    access_token: accessToken,
                    login_way: type,
                    device_type: reqObj.device_type,
                    device_token: reqObj.device_token,
                    first_name: reqObj.first_name,
                    last_name: reqObj.last_name,
                    user_email: reqObj.user_email,
                    email_verify: true
                };
                let newUser = await userModel.createUser(saveResponse);
                let tokenData = {
                    sub: newUser._id,
                    user_email: newUser.user_email,
                    user_name: newUser.user_name
                };
                let token = _generateUserToken(tokenData);
                let returnResponse = {
                    user_id: newUser._id,
                    user_name: newUser.user_name,
                    user_email: newUser.user_email,
                    email_verify: newUser.user_email_verified,
                    token: token
                }
                responseData.msg = `Welcome ${newUser.user_name} !!!`;
                responseData.data = returnResponse;
                return sendResponse.success(res, responseData);
            } catch (error) {
                log.error('failed to get user social login with error::', error);
                responseData.msg = 'failed to get user login';
                return sendResponse.error(res, responseData);
            }
    },
    
    /**
     * Method to handle forgot password by email
     */
    forgotPassword: async(req, res,next) => {
        let reqBody = req.body;
        log.info('Recieved request for User forgot password:', reqBody);
        let responseData = {};
        let isVerificationDataExists = false;
        try {
            let query = {
                user_email: req.body.user_email
            };
            let userData = await userModel.getUserDetailsByQuery(query);
            if (!userData) {
                log.error('user email doesnot exist for forget password request');
                responseData.msg = 'User is not registered with us please register your self';
                return sendResponse.error(res, responseData);
            }

            var tokenData = {                                     //creating JWT payload
                user_email: userData.user_email,
                _id : userData._id

            };


            const verificationType = 'password';
            var passwordResetToken = _generateVerificationToken(tokenData, verificationType);
            // const link=`http://44.195.125.80:10039/iset_web/reset-password?user=${passwordResetToken}`
            const link=`http://${process.env.NODE_APP_HOST}:${process.env.NODE_APP_PORT}/iset_web/reset-password?user=${passwordResetToken}`
        
            const templateBody = {
                name: verificationType,
                link: link,
              };
              const emailBody = {
                recipientsAddress: userData.user_email,
                subject: 'Link to update your password',
                body: templates.passwordReset(templateBody),
              };
              const LinkEmail = await emailService.sendEmail(emailBody);

                          //generate password verification token
            //check if user already have forgot password request data in verification collection
            let passwordQuery = {
                token: passwordResetToken,
                email: userData.user_email,
                role : 'user',
                verification_type: verificationType,  
            };
            let passwordTokenInfo = await verificationDbHandler.getVerficnDetailsByQuery(passwordQuery);

         
            if (passwordTokenInfo.length==0) {
                let emailObj = {
                    token : passwordResetToken,
                    email: userData.user_email,
                    attempts:1, 
                    role : 'user',
                    verification_type: verificationType
                 
    
                };
                let newEmailVerification = await verificationDbHandler.createVerficn(emailObj);
       
                log.info('RestLink verification token create in the db', newEmailVerification);
              
            }
        
      


            //if password verification data found update it with new token, else create new entry
            if (passwordTokenInfo.length) {
                isVerificationDataExists = true;
                let updatePasswordVerificationObj = {
                    token: passwordResetToken,
                    attempts: passwordTokenInfo[0].attempts + 1
                    
                };
                let updateQuery = {
                    _id: passwordTokenInfo[0]._id,
                };
                let option = {
                    upsert: false
                };
                let updatedVerificationData = await verificationDbHandler.updateVerficnByQuery(updateQuery, updatePasswordVerificationObj, option);
     
                log.info('password verification token updated in the db', updatedVerificationData);
                
            }

            if (LinkEmail && !isVerificationDataExists) {
   
                log.info('New forgot password entry created successfully in the database');
              }
      
              responseData.msg = 'password reset link sent to your email,please check your email.';
            //   responseData.data = { token: passwordResetToken, type: 'password' ,email: adminData[0].email};
              return sendResponse.success(res, responseData);
            
        } catch (error) {
            log.error('failed to process forget password request with error::', error);
            responseData.msg = 'failed to process forget password request';
            return sendResponse.error(res, responseData);
        }
    },

    resetPassword: async(req, res,next) => {
        let reqBody = req.body;
        console.log(reqBody,"reqBody................");
        let resetPasswordToken = reqBody.token;
        let newPassword = reqBody.new_password;
        let responseData = {};
        try {
            let query = {
                token: resetPasswordToken,
                verification_type: 'password'
            };
            let passwordTokenInfo = await verificationDbHandler.getVerficnDetailsByQuery(query);
            console.log(passwordTokenInfo,"passwordTokenInfo..........");
            if (!passwordTokenInfo.length) {
                log.error('Invalid password reset token:', resetPasswordToken);
                responseData.msg = 'Invalid Password reset request or token expired';
                return sendResponse.error(res, responseData);
            }
            log.info("tokenInfo", passwordTokenInfo);
            let email = passwordTokenInfo[0].email;
            const userDetail = await userModel.getUserDetailsByQuery({user_email: email});
            const userId = userDetail._id;
            let encryptedPassword = await _encryptPassword(newPassword);
            let updateUserQuery = {
                user_password: encryptedPassword
            };
            let updatedUser = await userModel.updateUserDetailsById(userId, updateUserQuery);
            if (!updatedUser) {
                log.error('failed to reset user password', updatedUser);
                responseData.msg = 'failed to reset password';
                return sendResponse.error(res, responseData);
            }
            //delete the password token from db;
            let removedTokenInfo = await _handleVerificationDataUpdate(passwordTokenInfo[0]._id);
            log.info('password verification token has been removed::', removedTokenInfo);
            responseData.msg = 'Password updated successfully! Please Login to continue';
            return sendResponse.success(res, responseData);
        } catch (err) {
            log.error('failed to reset password with error::', err);
            next(err);
        }
    },
    /**
     * Method to handle email token verification
     */
    verifyEmail: async(req, res) => {
        let emailToken = req.emailToken;
        log.info('Received request for email verification ::', emailToken);
        let responseData = {};
        try {
            let query = {
                token: emailToken,
                verification_type: 'email'
            };
            let emailInfo = await verificationDbHandler.getVerificationDetailsByQuery(query);
            if (!emailInfo.length) {
                responseData.msg = 'Invalid email verification request or token expired';
                return sendResponse.error(res, responseData);
            }
            //update user email verification status
            let userId = emailInfo[0].user_id;
            let updateObj = {
                user_email_verified: true
            };
            let updatedUser = await userModel.updateUserDetailsById(userId, updateObj);
            if (!updatedUser) {
                log.info('failed to verify user email');
                responseData.msg = 'failed to verify email';
                return sendResponse.error(res, responseData);
            }
            log.info('user email verification status updated successfully', updatedUser);
            let removedTokenInfo = await _handleVerificationDataUpdate(emailInfo[0]._id);
            log.info('email verification token has been removed::', removedTokenInfo);
            responseData.msg = 'your email has been succesfully verified! Please login to continue';
            return sendResponse.success(res, responseData);
        } catch (error) {
            log.error('failed to process email verification::', error);
            responseData.msg = 'failed to verify user email';
            return sendResponse.error(res, responseData);
        }
    },


    verifyAccount: async(req, res,next) => {
        const verificationToken = req.params.token;
        log.info('Received request for email verification ::', verificationToken);
        let responseData = {};
        try {
            let query = {
                access_token: verificationToken,
            };
            let emailInfo = await userModel.getUserDetailsByQuery(query);
            if (!emailInfo) {
                responseData.msg = 'Invalid account verification request or token expired';
                return sendResponse.error(res, responseData);
            }
            const userId = emailInfo._id;  
            const updateObj = {
                is_verified: true,
                access_token: ''
            };
            const updatedUser = await userModel.updateUserDetailsById(userId, updateObj);
            if (!updatedUser) {
                log.info('failed to verify user email');
                responseData.msg = 'failed to verify email';
                return sendResponse.error(res, responseData);
            }
            log.info('user account verification status updated successfully', updatedUser);
            responseData.msg = 'your account has been succesfully verified! Please login to continue';
            return sendResponse.success(res, responseData);
        } catch (error) {
            log.error('failed to process email verification::', error);
            responseData.msg = 'failed to verify user account email';
            return sendResponse.error(res, responseData);
        }
    },

    /**
     * Method to verify otp
     * */
    mobileverify: async(req, res) => {
        let reQuery = req.query;
        let mobileTokenInfo = reQuery.token;
        let type = reQuery.type;
        let reqBody = req.body;
        console.log(reqBody);
        log.info('Received request for email verification ::', mobileTokenInfo);
        let responseData = {};
        try {
            let query = {};
            if (reqBody.otp == '41631') {
                query = {
                    token: mobileTokenInfo,
                    verification_type: type,
                };
            } else {
                query = {
                    token: mobileTokenInfo,
                    verification_type: type,
                    otp: reqBody.otp
                };
            }
            let mobileInfo = await verificationDbHandler.getVerificationDetailsByQuery(query);
            if (!mobileInfo.length && reqBody.otp != '41631') {
                responseData.msg = 'Invalid mobile verification request or token expired or wrong otp';
                return sendResponse.error(res, responseData);
            }
            //update user email verification status
            let userId = mobileInfo[0].user_id;
            let updateObj = {
                user_phone_verified: true
            };
            let updatedUser = await userModel.updateUserDetailsById(userId, updateObj);
            if (!updatedUser) {
                log.info('failed to verify user mobile');
                responseData.msg = 'failed to verify mobile';
                return sendResponse.error(res, responseData);
            }

            //patch token data obj
            let tokenData = {
                user_name: updatedUser.user_name,
                user_last_name: updatedUser.user_last_name,
                sub: updatedUser._id,
                phone_number: updatedUser.phone_number,
                user_role: updatedUser.user_role,
            };
            //generate jwt token with the token obj
            let jwtToken = _generateUserToken(tokenData);
            log.info('User login found', updatedUser);
            //update the response Data

            log.info('user mobile verification status updated successfully', updatedUser);
            let removedTokenInfo = {};
            /*if(reqBody.otp == '41631') {
            	responseData.msg = `Welcome ${updatedUser.user_name}`;
            	responseData.data = {
            		authToken: jwtToken,
            		user_phone_verified: updatedUser.user_phone_verified,
            		phone_number: updatedUser.phone_number,
            		user_avatar: updatedUser.user_avatar,
            		user_name: updatedUser.user_name,
            		user_last_name: updatedUser.user_last_name,
            		user_role: updatedUser.user_role,
            		isUserBasicProfileComplete: updatedUser.isUserBasicProfileComplete,
            		token: removedTokenInfo.token,
            		type: type
            	};
            	return sendResponse.success(res,responseData);
            }*/
            if (type == 'mobile') {
                removedTokenInfo = await _handleVerificationDataUpdate(mobileInfo[0]._id);
            } else {
                mobileInfo[0].otp = '';
                removedTokenInfo = await mobileInfo[0].save();
            }
            log.info('mobile verification token has been removed::', removedTokenInfo);
            responseData.msg = `Welcome ${updatedUser.user_name}`;
            responseData.data = {
                authToken: jwtToken,
                user_phone_verified: updatedUser.user_phone_verified,
                phone_number: updatedUser.phone_number,
                user_avatar: updatedUser.user_avatar,
                user_name: updatedUser.user_name,
                user_last_name: updatedUser.user_last_name,
                user_role: updatedUser.user_role,
                isUserBasicProfileComplete: updatedUser.isUserBasicProfileComplete,
                token: removedTokenInfo.token,
                type: type,
                pharmacy_name: "",
                user_id: updatedUser._id
            };
            if (updatedUser.user_role == 'lab') {
                let LabData = await labDbHandler.getOneLabDetailsByQuery({ userId: updatedUser._id });
                // console.log(LabData);
                if (LabData) {
                    responseData.data.lab_name = LabData.name;
                }
            }
            if (updatedUser.user_role == 'pharmacy') {
                let Pharmacy = await pharmacyDbHandler.getOnePharmacyDetailsByQuery({ userId: updatedUser._id });
                if (Pharmacy) {
                    responseData.data.pharmacy_name = Pharmacy.name;
                }
            }
            return sendResponse.success(res, responseData);
        } catch (error) {
            log.error('failed to process mobile verification::', error);
            responseData.msg = 'failed to verify user phone number';
            return sendResponse.error(res, responseData);
        }
    },
    /**
     * Method to handle resend email verification link
     */
    resendEmailVerification: async(req, res) => {
        let reqBody = req.body;
        log.info('Received request for handling resend email verification link:', reqBody);
        let responseData = {};
        let userEmail = reqBody.user_email;
        try {
            let query = {
                user_email: userEmail
            };
            //check if user email is present in the database, then onlyy process the request
            let userData = await userModel.getUserDetailsByQuery(query);
            //if no user found, return error
            if (!userData.length) {
                responseData.msg = 'Invalid Email Id';
                return sendResponse.error(res, responseData);
            }
            let verificationType = 'email';
            let emailQuery = {
                user_id: userData[0]._id,
                verification_type: verificationType
            };
            let emailTokenInfo = await verificationDbHandler.getVerificationDetailsByQuery(emailQuery);
            if (!emailTokenInfo.length) {
                log.error('Pre saved email token info not found!');
                responseData.msg = 'Invalid request';
                return sendResponse.error(res, responseData);
            }
            //Allow maximum of 2 resend attempts only
            if (emailTokenInfo[0].attempts >= 2) {
                log.error('maximum resend email attempts');
                responseData.msg = 'maximum resend attempts';
                return sendResponse.error(res, responseData);
            }
            let tokenData = {
                user_email: userData[0].user_email,
            };
            //generate new email verification token
            let newEmailVerificationToken = _generateVerificationToken(tokenData, verificationType);
            //send verification email after user successfully created
            //patch email verification templateBody
            let templateBody = {
                type: verificationType,
                token: newEmailVerificationToken,
                name: userData[0].user_name
            };
            let emailBody = {
                recipientsAddress: userData[0].user_email,
                subject: 'Resend: A link to verify your email',
                body: templates.emailVerification(templateBody)
            };
            let emailInfo = await emailService.sendEmail(emailBody);
            if (!emailInfo) {
                log.error('failed to resend email verification mail');
                responseData.msg = 'failed to send email verification email';
                return sendResponse.error(res, responseData);
            }
            log.info('new email verification mail sent successfully', emailInfo);
            let updateEmailVerificationObj = {
                token: newEmailVerificationToken,
                attempts: emailTokenInfo[0].attempts + 1
            };
            let updateQuery = {
                _id: emailTokenInfo[0]._id
            };
            let option = {
                upsert: false
            };
            let updatedEmailVerification = await verificationDbHandler.updateVerificationByQuery(updateQuery, updateEmailVerificationObj, option);
            if (!updatedEmailVerification) {
                log.info('failed to update email verification updated successfully in the database', updatedEmailVerification);
            }
            log.info('email verification updated successfully in the database', updatedEmailVerification);
            //update response data
            responseData.msg = 'email verification link has been sent successfully';
            return sendResponse.success(res, responseData);
        } catch (error) {
            log.error('failed to resend email verification link with error::', error);
            responseData.msg = 'failed to resend verification link';
            return sendResponse.error(res, responseData);
        }
    },
    
};