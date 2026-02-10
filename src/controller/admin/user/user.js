'use strict';
const moment = require("moment");
const logger = require("../../../helpers/logger");
const log = new logger("adminUserController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const userModel = dbService.User;
const lib = require('../../../helpers/lib.js');

  
  module.exports = {
    getAllUsers : async (req,res,next) => {
        try {
          let query = {} ,response = {} ;  
          // const pageInfo = lib.checkPagination(req.query);
          const allUsers = await userModel.getAllUsers(query,'',"");
          if (!allUsers) {
            response.msg = "no user found"
            return sendResponse.success(res,response)
          }
          response.data = {
            users: allUsers.data,
            total: allUsers.total
          };
          response.msg = "Users fetched successfully";
          return sendResponse.success(res,response);
        } catch (err) {
          log.error("failed to get userList  with error::", err);
          next(err); 
        }
    },

    getUserDetailsById : async (req,res,next) => { 
      try {
        let query = {} ,response = {} ;
        const userdetail = await userModel.getUserDetailsById({ _id: req.params.userId });
        if(!userdetail) {
          log.info('user with given UserId did not exist in the DB ')
          throw new Error(" user not found !")
        }
        response.data = userdetail;
        response.msg = "User Details fetched  successfully";
        return sendResponse.success(res,response);
      } catch (err) {
        log.error("failed to get user Details By Id with error::", err);
        next( err);
      }
    },

    createUser : async (req,res,next) => {
      try {
        let response = {} ;
        let checkEmail = await userModel.getUserDetailsByQuery({ user_email: req.body.user_email });
        if (checkEmail) {
          log.info('user Email already exist !')
          response.msg = "User email already exist.";
          return sendResponse.error(res,response); 
        }
        let reqObj = {
          user_name: req.body.user_name,
          mobile_no : req.body.mobile_no,
          user_email: req.body.user_email,
          user_password: req.body?.user_password,
          is_active: req.body.active_status,
          isVerified: req.body.isVerified,
      }
      const userdata = await userModel.createUser(reqObj);
      if(!userdata) {
        log.info('error while creating user')
        throw new Error(" error while creating user!")
      }
        response.data = userdata;
        response.msg = "User created successfully";
        return sendResponse.success(res,response);
      } catch (err) {
        log.error("failed to create user with error::", err);
        next( err );
    }
  },

    updateUserByID : async (req,res,next) => { 
      try {
        let response = {} ;
        let reqObj = {
          user_name: req.body.user_name,
          mobile_no : req.body.mobile_no,
          user_email: req.body.user_email,
          user_password: req.body.user_password,
          isVerified: req.body.isVerified,
          is_active: req.body.active_status
      }
      const userdata = await userModel.updateUserDetailsById({ _id: req.params.userId }, reqObj);
      if(!userdata) {
        log.info('user with given UserId did not exist in the DB ')
        next( httpErrors(400, 'User not found'));
      }
        response.data = userdata;
        response.msg = `User data updated successfully`;
        return sendResponse.success(res,response);
      } catch (error) {
        log.error("failed to update user with error::", err);
        next( err );
      }
    },
    changeUserStatus : async (req,res,next) => {
      try {
        const userID = req.params.userId;
        const status = req.params.status;
        let response = {} ;
        const reqObj = {
          is_active: status
      }
      
      const userdata = await userModel.updateUserDetailsById({ _id: userID }, reqObj);
      if(!userdata) {
        log.info('user with given UserId did not exist in the DB ')
        throw new Error(" user not found !")
      }
        response.data = userdata;
        response.msg = `user ${req.params.userId} updated successfully`;
        return sendResponse.success(res,response);
      } catch (err) {
        log.error("failed to update user with error::", err);
        next( err );
      }
    },

    deleteUserByID : async (req,res,next) => { 
      try {
        let response = {} ;
        const deletedUser = await userModel.deleteUserById({ _id: req.params.userId });
        if (!deletedUser) {
          log.info('user with given UserId did not exist in the DB ')
          next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));
        }
        response.data = deletedUser;
        response.msg = `User  deleted successfully.`;
        return sendResponse.success(res,response);
      } catch (err) {
        log.error("failed to delete user with error::", err);
        next(err);
      }
    }

  }