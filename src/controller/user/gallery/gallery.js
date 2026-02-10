'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("userGalleryController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const eventModel = dbService.Event;
const event = require("../../../dataBase/models/event")
const imageModel = dbService.ImageGallery;
const videoModel = dbService.VedioGallery;
const userModel = dbService.User;


module.exports = { 
    getAllImages : async (req,res,next) => {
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
            response.msg = "all images fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get iamge List with error::", err);
            next( err); 
        }
    },
    getAllVideos : async (req,res,next) => {
        try {   
            let query = {} ,response = {};
            log.info("request received for getting All Images",req.body);
            // const pageInfo = lib.checkPagination(req.query);
            const allVieos = await videoModel.getVideoDetailsByQuery({},{},{});
            if (!allVieos) {
              log.info('no videos found in the dadabase ')
              response.data = []
              response.msg = "no videos found"
              return sendResponse.success(res,response)
            }
            response.data = {
                videos : allVieos.data,
                total : allVieos.total
            };
            response.msg = "all videos fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get video List with error::", err);
            next( err); 
        }
    },

    getAllEvents : async (req,res,next) => {
        try {   
            let query = {} ,response = {} ;
            log.info("request received for getting All events",req.body);
            // const pageInfo = lib.checkPagination(req.query);
            let events = await eventModel.getEventDetailsByQuery(query,'','');
            if (!events) {
              log.info('no event find in the dadabase ')
              response.data = []
              response.msg = "no event scheduled"
              return sendResponse.success(res,response)
            }
            response.data = {
                events : events.data,
                total : events.total
            };
            response.msg = "all events fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get eventList with error::", err);
            next(err.message); 
        }
    },
    getRecent: async (req, res) => {
        let responseData = {};
        try {
            // Get the current date
            const currentDate = new Date();
            // Find events where event_date is greater than the current date
            const events = await event.find({ event_date: { $gt: currentDate } });
            console.log(events,"events.................");
            if (!events || events.length === 0) {
                responseData.msg = "No Such Event exists";
                return sendResponse.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully !!!";
            responseData.data = events;
            return sendResponse.success(res, responseData);
        } catch (error) {
            // If an error occurs during the database query, send an error response
            console.error('Failed to fetch event data with error:', error);
            responseData.msg = 'Failed to fetch event data';
            return sendResponse.error(res, responseData);
        }
    }
}