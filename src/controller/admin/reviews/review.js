'use strict';
const httpErrors = require('http-errors');
const mongoose = require('mongoose');
const logger = require("../../../helpers/logger");
const log = new logger("ReviewController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const sendResponse = require("../../../helpers/customResponse");
const reviewModel = dbService.Review;
const multer = require('../../../helpers/multer/multer');
const lib = require('../../../helpers/lib.js');

module.exports = {
    addReview : async (req, res, next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            if (!req.file) {
                log.info('review image is required');
                next(httpErrors(400,"Review image is required."));
            } 
                log.info('Review request body  recieved ::',req.file)
                const imgUrl = await multer.uploadFileToS3(req.file)
                log.info('Reviewer img uploaded to aws S3 bucket',imgUrl);
                let ReviewObj = {
                    full_name: req.body.fullName,
                    title : req.body.title, 
                    company: req.body.company,
                    description: req.body.description,
                    location : req.body.location,
                    reviewer_img : imgUrl,
                }
                const reviewAdded  = await  reviewModel.createReview(ReviewObj)
                if (!reviewAdded) {
                    log.info('review not added in DB , error while adding review image & link')
                    next(httpErrors(400,"error while adding review images."));
                }
                log.info('Review  added succesfully in Database')
                response.data = reviewAdded
                response.msg = "Review   added successfully"
                return  sendResponse.success(res,response);
    
        } catch (err) {
            log.error("failed to add review with error::", err);
            next(err);  
        }
    },

    updateReviewData: async (req, res, next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            let query = {
                _id : req.params.reviewId
            }
            let ReviewObj = {
                full_name: req.body.fullName,
                title : req.body.title, 
                company: req.body.company,
                description: req.body.description,
                location : req.body.location,
                
            }
                if (req.file) {
                    const imgUrl = await multer.uploadFileToS3(req.file);
                    ReviewObj.reviewer_img = imgUrl
                }
                const reviewAdded  = await  reviewModel.updateReviewDetailsById(query,ReviewObj)
                if (!reviewAdded) {
                    log.info('review not updated in DB , error while adding review image & link')
                    response.msg = "Error while updating review assests and link";
                    return sendResponse.error(res,response);
                }
            log.info('Review updated  succesfully in Database.')
            response.data = reviewAdded
            response.msg = "Review updated successfully."
            return  sendResponse.success(res,response);
            }catch (err) {
            log.error("failed to update review assets with error::", err);
            next(err);  
            }

},

    getReviewList : async (req,res,next) => {
        try {   
            let query = {} ,response = {};
            log.info("request received for getting All review data",req.body);
            // const pageInfo = lib.checkPagination(req.query);
            const reviewData = await reviewModel.getReviewDetailsByQuery(query,'' , '');
            if (!reviewData) {
            log.info('no review data  find in the dadabase ')
            response.data = []
            response.msg = "No review data found"
            return sendResponse.success(res,response)
            }
            response.data = {
                review : reviewData.data,
                total : reviewData.total
            };
            response.msg = "All review data fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get review data  List with error::", err);
            next( err); 
        }
    },

    getReviewDataById : async (req,res,next) => {
        try {
            let response = {} ;
            log.info("request received for get details of Image byID ",req.params.reviewId);
            const reviewData = await reviewModel.getReviewDetailsById({_id:req.params.reviewId});
            if (!reviewData) {
            response.msg = "Error while fetching Review details."
            return sendResponse.success(res,response)
            }
            response.data = reviewData;
            response.msg = "Review details fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get ReviewList with error::", err);
            next( err); 
        }
    },

    deleteReviewData : async (req,res,next) => {
        try {
            log.info('request received for deleting Review')
            let response = {} ;
            let query = {
                _id : req.params.reviewId
            }     
            let deltdReviewData = await reviewModel.deleteReviewById(query);
            if (!deltdReviewData) {
                log.info('Review data  not found in the Database');
                next(httpErrors(400,"Review data  not found in the Database"));
            }
            log.info('Review  data deleted successfully from database')
            response.data = deltdReviewData;
            response.msg = "Review deleted successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get ReviewList with error::", err);
            next( err); 
        }
    }

}