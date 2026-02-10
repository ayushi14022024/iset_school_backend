'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("ImageController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const imageModel = dbService.ImageGallery;
const multer = require('../../../helpers/multer/multer');
const lib = require('../../../helpers/lib.js');


module.exports = {
    addImage: async (req,res,next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            if (!req.file) {
                log.info('event image is required');
                next(httpErrors(400,"event image is required."));
            } 
                log.info('Image recieved ::',req.file)
                const imageUrl = await multer.uploadFileToS3(req.file)
                log.info('image uploaded to aws S3 bucket',imageUrl);
                let ImageObj = {
                    name: req.body.image_name,
                    image_url : imageUrl, 
                    isPaid: req.body.paid,
                    description: req.body.description,
                    price : req.body.price ? parseFloat(req.body.price) : 0,
                }
                const ImageAdded  = await  imageModel.createImage(ImageObj)
                if (!ImageAdded) {
                    log.info('Image not added in DB , error while adding Image')
                    next(httpErrors(400,"error while adding Images."));
                }
                log.info('Image added succesfully in Database')
                response.data = ImageAdded
                response.msg = "Image added successfully"
                return  sendResponse.success(res,response);
    
        } catch (err) {
            log.error("failed to add Images with error::", err);
            next(err);  
        }
    },
    
    getImageList : async (req,res,next) => {
        try {   
            let query = {} ,response = {};
            log.info("request received for getting All Images",req.body);
            // const pageInfo = lib.checkPagination(req.query);
            const allimages = await imageModel.getImageDetailsByQuery(query,'' , '');
            if (!allimages) {
              log.info('no Images find in the dadabase ')
              response.data = []
              response.msg = "no Images found"
              return sendResponse.success(res,response)
            }
            response.data = {
                images : allimages.data,
                total : allimages.total
            };
            response.msg = "all Images fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get iamge List with error::", err);
            next( err); 
        }
    },
    getImageDetailById : async (req,res,next) => {
        try {
            let response = {} ;
            let query = {
                _id : req.params.imageId
            } 
            log.info("request received for get details of Image byID ",req.params.imageId);
            const ImageData = await imageModel.getImageDetailsById(query);
            if (!ImageData) {
              response.msg = "Image details fetched successfully"
              return sendResponse.success(res,response)
            }
            response.data = ImageData;
            response.msg = "Image details fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get iamgeList with error::", err);
            next( err); 
        }
    },

    updateImageById : async (req,res,next) => {
        try {
        let response = {} ;
        const query = { _id : req.params.imageId };
        log.info("request received for updating Image details ",req.body);
           let  updatedDocs = {
                name: req.body.image_name,
                isPaid: req.body.paid,
                description: req.body.description,
                price : req.body.price ? parseFloat(req.body.price) : 0,
            }
            
            if (req.file) {
                const imageUrl = await multer.uploadFileToS3(req.file);
                updatedDocs.image_url = imageUrl;
            }
            const updatedData = await imageModel.updateImageDetailsById(query,updatedDocs);
            if(!updatedData) {
                log.info('error occured while updating the Image in Database');
                next(httpErrors(404, { "apiStatus": "Failure", "msg": "error while updating the Image" }));
            }
            response.data = updatedData;
            response.msg = "Image details updated successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get iamgeList with error::", err);
            next( err); 
        }
    },

    deleteImage : async (req,res,next) => {
        try {
            log.info('request received for deleting Image')
            let response = {} ;
            let query = {
                _id : req.params.imageId
            }     
            let phtoDelted = await imageModel.deleteImageById(query);
            if (!phtoDelted) {
                log.info('Image not found in the Database');
                throw new Error("Image not found in the Database")
            }
            log.info('Image deleted successfully from database')
            response.data = phtoDelted;
            response.msg = "Image deleted successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get iamgeList with error::", err);
            next( err); 
        }
    }

  }