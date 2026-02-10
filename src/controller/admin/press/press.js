'use strict';
const httpErrors = require('http-errors');
const mongoose = require('mongoose');
const logger = require("../../../helpers/logger");
const log = new logger("PressController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const sendResponse = require("../../../helpers/customResponse");
const pressModel = dbService.Press;
const multer = require('../../../helpers/multer/multer');
const lib = require('../../../helpers/lib.js');


module.exports = {
    addPressData : async (req, res, next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            if (!req.file) {
                log.info('press image is required');
                next(httpErrors(400,"press image is required."));
            } 
                log.info('Press assests recieved ::',req.file)
                const assetUrl = await multer.uploadFileToS3(req.file)
                log.info('Press assests uploaded to aws S3 bucket',assetUrl);
                let pressObj = {
                    name: req.body.name,
                    press_assets : assetUrl, 
                    press_link: req.body.pressLink,
                }
                const pressAdded  = await  pressModel.createPress(pressObj)
                if (!pressAdded) {
                    log.info('press not added in DB , error while adding press image & link')
                    next(httpErrors(400,"error while adding press images."));
                }
                log.info('Press assests added succesfully in Database')
                response.data = pressAdded
                response.msg = "Press link added successfully"
                return  sendResponse.success(res,response);
    
        } catch (err) {
            log.error("failed to add Images with error::", err);
            next(err);  
        }
    },

    updatePressData: async (req, res, next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            let query = {
                _id : req.params.pressId
            }
                let pressObj = {
                    name: req.body.name,
                    press_link: req.body.pressLink,
                }
                if (req.file) {
                    const assetUrl = await multer.uploadFileToS3(req.file)
                    pressObj.press_assets = assetUrl;
                }
                const pressAdded  = await  pressModel.updatePressDetailsById(query,pressObj)
                if (!pressAdded) {
                    log.info('press not added in DB , error while adding press image & link')
                    response.msg = "erorr while updating press assests and link";
                    return sendResponse.error(res,response);
              }
            log.info('Press assests added succesfully in Database')
            response.data = pressAdded
            response.msg = "Press link updated successfully"
            return  sendResponse.success(res,response);
            }catch (err) {
            log.error("failed to update press assets with error::", err);
            next(err);  
            }

},

    getPressList : async (req,res,next) => {
        try {   
            let query = {} ,response = {};
            log.info("request received for getting All press data",req.body);
            // const pageInfo = lib.checkPagination(req.query);
            const pressData = await pressModel.getPressDetailsByQuery(query,'' , '');
            if (!pressData) {
            log.info('no press data  find in the dadabase ')
            response.data = []
            response.msg = "no press data found"
            return sendResponse.success(res,response)
            }
            response.data = {
                press : pressData.data,
                total : pressData.total
            };
            response.msg = "All press data fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get press data  List with error::", err);
            next( err); 
        }
    },

    getPressDataById : async (req,res,next) => {
        try {
            let response = {} ;
            log.info("request received for get details of Image byID ",req.params.pressId);
            const pressData = await pressModel.getPressDetailsById(req.params.pressId);
            if (!pressData) {
            response.msg = "Error while fetching Press details."
            return sendResponse.success(res,response)
            }
            response.data = pressData;
            response.msg = "Press details fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get pressList with error::", err);
            next( err); 
        }
    },

    deletePressData : async (req,res,next) => {
        try {
            log.info('request received for deleting Press')
            let response = {} ;
            let query = {
                _id : req.params.pressId
            }     
            let deltdPressData = await pressModel.deletePressById(query);
            if (!deltdPressData) {
                log.info('Press data  not found in the Database');
                throw new Error("Press data  not found in the Database")
            }
            log.info('Press  data deleted successfully from database')
            response.data = deltdPressData;
            response.msg = "Data deleted successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get pressList with error::", err);
            next( err); 
        }
    }

}