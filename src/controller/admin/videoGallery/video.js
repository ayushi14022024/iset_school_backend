"use strict";
const moment = require("moment");
const logger = require("../../../helpers/logger");
const log = new logger("adminVedioController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const multer = require('../../../helpers/multer/multer');
const videoModel = dbService.VedioGallery;
const lib = require('../../../helpers/lib.js');


module.exports = {
    addVideo : async (req,res,next) => {
        try {
            let response = {};
            const data = req.body;
            log.info("request body received",req.body);
            if (!req.file) {
                log.info('vedio is required');
                throw new Error("vedio file is required !")
            } 
                log.info('vedio recieved ::',req.file)
                console.log("\n\n\n 24242424 req.filereq.files",req.file);
                const videoUrl = await multer.uploadFileToS3(req.file)
                log.info('video uploaded to aws S3 bucket \n\n\n\n ',videoUrl);
                let videoObj = {
                    name: data.video_name,
                    video_url : videoUrl, 
                    isPaid: data.isPaid,
                    description: data.description,
                    uploader: data.uploader,
                    // category: data.category,
                    is_publish: data.publish,
                    price : parseFloat(data.price)
                }

                console.log("\n\n\n\n\ 38383838383838 videoObj",videoObj);
                const videoAdded  = await  videoModel.createVideo(videoObj)
                // const videoAdded  = true
                if (!videoAdded) {
                    log.info('video not added in DB , error while adding video')
                    throw new Error(" Error while adding photos !")
                }
                log.info('video added succesfully in Database')
                response.data = videoAdded
                response.msg = "Video added successfully."
                return  sendResponse.success(res,response);
    
        } catch (err) {
            log.error("failed to add videos with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));  
        }
    },
    
    getAllVideos : async (req,res,next) => {
        try {   
            let query = {} ,response = {} ;
            log.info("request received for getting videos",req.body);
            // const pageInfo = lib.checkPagination(req.query);
            const videos = await videoModel.getVideoDetailsByQuery(query,'','');
            if (!videos) {
              log.info('no videos find in the dadabase ')
              response.data = []
              response.msg = "No videos found."
              return sendResponse.success(res,response)
            }
            response.data = {
                videos : videos.data,
                total : videos.total
            };
          
            response.msg = "Videos fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to add videos with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    getVideoDetailById : async (req,res,next) => {
        try {
            let response = {} ;
            let query = {
                _id : req.params.videoId
            } 
            log.info("request received for get details of video by ID ",req.params.videoId);
            const videoData = await videoModel.getVideoDetailsById(query);
            if (!videoData) {
              throw new Error(" Video  doesn't exist .")
            }
            response.data = videoData;
            response.msg = "Video details fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get video details by Id with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    updateVideoById : async (req,res,next) => {
        try {

            console.log(req.body,"body............");
            let response = {} , updatedDocs = {};
            const query = { _id : req.params.videoId };
            log.info("request received for updating video details ",req.body);
            if (req.file) {
                const videoUrl = await multer.uploadFileToS3(req.file);
                updatedDocs.video_url = videoUrl;
            }
            updatedDocs.name   = req.body.video_name;
            updatedDocs.description = req.body.description;
            updatedDocs.isPaid = req.body.isPaid;
            updatedDocs.price  = parseFloat(req.body.price);
            updatedDocs.uploader = req.body.uploader;
            updatedDocs.is_publish = req.body.publish;
            const updatedData = await videoModel.updateVideoDetailsById(query,updatedDocs);
            if(!updatedData) {
                log.info('error occured while updating the video in Database');
                next(httpErrors(404, { "apiStatus": "Failure", "msg": "error while updating the video" }));
            }
            response.data = updatedData;
            response.msg = "Video details updated successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to add photos with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    deleteVideo : async (req,res,next) => {
        try {
            log.info('request received for deleting video')
            let response = {} ;     
            const videoDelted = await videoModel.deleteVideoById({_id : req.params.videoId});
            if (!videoDelted) {
                log.info('video not found in the Database');
                throw new Error("Video not found in the database.")
            }
            log.info('video deleted successfully from database')
            response.data = videoDelted;
            response.msg = "Video deleted successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to delete video with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    }

  }