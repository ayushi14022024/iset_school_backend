"use strict";
const moment = require("moment");
const logger = require("../../../helpers/logger");
const log = new logger("adminEventController").getChildLogger();
const config = require('../../../config/environment');
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const multer = require('../../../helpers/multer/multer');
const eventModel = dbService.Event;
const lib = require('../../../helpers/lib.js');


module.exports = {
    addEvent: async (req,res,next) => {
        try {
            let response = {};
            log.info("request body received for adding event ",req.body);
            if (!req.file) {
                log.info('event  is required');
                throw new Error("event photo is required !");
            } 
            log.info('photo recieved ::',req.file)
            const imageUrl = await multer.uploadFileToS3(req.file)
            log.info('phto uploaded to aws S3 bucket',imageUrl);
            let eventObj = {
                title: req.body.title,
                description : req.body.description,
                event_date : req.body.event_date,
                event_time : req.body.event_time,
                event_address : req.body.event_address,
                host_name : req.body.host_name,
                is_published : req.body.published,
                threshold_limit : req.body.maximum_attendees,
                currentBookingCnt : req.body.current_attendees,
                event_images : imageUrl,
            }

            const eventAdded  = await eventModel.createEvent(eventObj)
            if (!eventAdded) {
                log.info('event not added in DB , error while adding event')
                throw new Error(" error while adding event !")
            }
            log.info('event added succesfully in Database')
            response.data = eventAdded
            response.msg = "Event added successfully."
            return  sendResponse.success(res,response);
    
        } catch (err) {
            log.error("failed to add event with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));  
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
            response.msg = "all event fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get eventList with error::", err);
            next(err.message); 
        }
    },
    getEventsDetailById : async (req,res,next) => {
        try {
            let response = {} ;
            let query = {
                _id : req.params.eventId
            } 
            log.info("request received for get details of photo byID ",req.params.eventId);
            const eventData = await eventModel.getEventDetailsById(query);
            if (!eventData) {
              response.msg = "photo details fetched successfully"
              return sendResponse.success(res,response)
            }
            response.data = eventData;
            response.msg = "photo details fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get Event details by Id with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    updateEventById : async (req,res,next) => {
        try {
            let response = {} , updatedDocs = {};
            const query = { _id : req.params.eventId };
            log.info("request received for updating Events details ",req.body);
            updatedDocs.title = req.body.title;
            updatedDocs.description = req.body.description;
            updatedDocs.event_date = req.body.event_date;
            updatedDocs.event_time = req.body.event_time;
            updatedDocs.event_address = req.body.event_address;
            updatedDocs.host_name = req.body.host_name;
            updatedDocs.is_published = req.body.published;
            updatedDocs.threshold_limit = req.body.maximum_attendees;
            updatedDocs.currentBookingCnt = req.body.current_attendees;
            if (req.file) {
                const imageUrl = await multer.uploadFileToS3(req.file);
                updatedDocs.event_images = imageUrl;
            }
            const updatedData = await eventModel.updateEventDetailsById(query,updatedDocs);
            if(!updatedData) {
                log.info('error occured while updating the event in Database');
                throw new Error("error while updating the event")
            }
            response.data = updatedData;
            response.msg = "event details updated successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to add event with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    deleteEvent : async (req,res,next) => {
        try {
            log.info('request received for deleting event')
            let response = {} ;
            let query = {
                _id : req.params.eventId
            }     
            let EventDelted = await eventModel.deleteEventById(query);
            if (!EventDelted) {
                log.info('event not found in the Database');
                throw new Error("event not found in the Database")
             
            }
            log.info('event deleted successfully from database')
            response.data = EventDelted;
            response.msg = "Event deleted successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to delete event with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    }
  }

