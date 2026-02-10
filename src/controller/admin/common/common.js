'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const contentModel = dbService.Content;
const eventModel = dbService.Event;
const imageModel = dbService.ImageGallery;
const videoModel = dbService.VedioGallery;
const userModel = dbService.User;
const projectModel = dbService.Project;
const contactModel = dbService.Contact;


module.exports = { 
    getDashboard : async (req,res,next) => {
        let response = {};
        try {
            const totalEvents = await eventModel.getEventDetailsByQuery({},{},{});
            const totalImages = await imageModel.getImageDetailsByQuery({},{},{});
            const totalVideos = await videoModel.getVideoDetailsByQuery({},{},{});
            const totalUsers = await userModel.getAllUsers({},{},{});
            const totalContacts = await contactModel.getContactDetailsByQuery({},{},{});
            const totalProject = await projectModel.getProjectDetailsByQuery({},{},{});
            response.data = {
                totalEvents : totalEvents.total,
                totalImages: totalImages.total,
                totalVideos: totalVideos.total,
                totalUsers: totalUsers.total,
                totalProjects: totalProject.total
            }
            response.msg = "dashboard fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get dashboard with error::", err);
            // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));
            response.msg =  'failed to get dashboard '
            return responseHelper.error(res, response)
        }
    },

    addContent : async (req,res,next) => {
        try {
            log.info('request received for adding content')
            let response = {} ;
            if (!req.body) {
                log.info('content is required');
                // next(httpErrors(400,"Content is required."));
                response.msg =  'Content is required.'
                return responseHelper.error(res, response)
            }
            let contentObj = {
                title : req.body.content_title,
                description : req.body.content_description,
                short_description : req.body.short_description,
            }

            const contentAdded = await contentModel.createContent(contentObj);
            if (!contentAdded) {
                log.info('content not added in the database');
                // next(httpErrors(400, "error while adding content"));
                response.msg =  'error while adding content.'
                return responseHelper.error(res, response)
            }
            log.info('content added successfully in the database');
            response.data = contentAdded;
            response.msg = "Content added successfully.";
            return sendResponse.success(res,response);

    }catch (err) {
        log.error("failed to add content with error::", err);
        // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message }));
        response.msg =  'failed to add content'
        return responseHelper.error(res, response)
    }
    },

    getContentById : async (req,res,next) => {
        try {
            log.info('request received for getting contentof Id ',req.params.contentId)
            let response = {}  , contentId = req.params.contentId;  
            const content = await contentModel.getContentDetailsById({_id : req.params.contentId});
            if (!content) {
                log.info('content not found in the Database for ID ',contentId);
                // next(httpErrors(400,`Content not found in the Database for Id ${contentId}`));
                response.msg =  `Content not found in the Database for Id ${contentId}`
                return responseHelper.error(res, response)
           
            }
            log.info('content fetched successfully from database')
            response.data = content;
            response.msg = "Content fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get content with error::", err);
            // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
            response.msg = "failed to get content "
            return responseHelper.error(res, response)
        }
    },

    getAllContent : async (req,res,next) => {
        try {
            log.info('request received for getting content')
            let response = {} , query = {} ;
            const content = await contentModel.getContentDetailsByQuery(query,'','');
            if (!content) {
                log.info('no content find in the dadabase ')
                response.data = []
                response.msg = "No content found."
                return sendResponse.success(res,response)
            }
            response.data = {
                content : content.data,
                total : content.total
            };
            response.msg = "Content fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get content with error::", err);
            // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
            response.msg = "failed to get content "
            return responseHelper.error(res, response)
        }
    },

    deleteContent : async (req,res,next) => {
        try {
            log.info('request received for deleting content')
            let response = {} ;
            // let query = {
            //     _id : req.params.contentId
            // }     
            const contentDelted = await contentModel.deleteContentById({_id : req.params.contentId});
            if (!contentDelted) {
                log.info('content not found in the Database');
                throw new Error("content not found in the Database")
            }
            log.info('content deleted successfully from database')
            response.data = contentDelted;
            response.msg = "content deleted successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to delete content with error::", err);
            // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
            response.msg = "failed to delete content "
            return responseHelper.error(res, response)
        }
    },

    updateContent : async (req,res,next) => {
        try {
            log.info('request received for updating content')
            let response = {} ;
            let updatedData = {
                title : req.body.content_title,
                description : req.body.content_description,
                short_description : req.body.short_description,
            }
            const contentUpdated = await contentModel.updateContentDetailsById({_id : req.params.contentId},updatedData);
            if (!contentUpdated) {
                log.info('content not found in the Database');
                throw new Error("content not found in the Database")
            }
            log.info('content updated successfully from database')
            response.data = contentUpdated;
            response.msg = "content updated successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to update content with error::", err);
            next( err); 
        }
    },

    getContactList : async (req,res,next) => {
        try {
            log.info('request received for getting contact list')
            let response = {} , query = {} ;
            const contact = await contactModel.getContactDetailsByQuery(query,'','');
            if (!contact) {
                log.info('no contact find in the dadabase ')
                response.data = []
                response.msg = "No contact found"
                return sendResponse.success(res,response)
            }
            response.data = {
                contact : contact.data,
                total : contact.total
            };
            response.msg = "Contact fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get contact with error::", err);
            // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
            response.msg = "failed to get content "
            return responseHelper.error(res, response)
        }
    },

    getContactdetails: async (req, res,next) => {
        try {
            log.info('request received for getting contact details by Id ',req.params.contactId)
            let response = {}  , contactId = req.params.contactId;  
            const contact = await contactModel.getContactDetailsById({_id : req.params.contactId});
            if (!contact) {
                log.info('contact not found in the Database for ID ',contactId);
                // next(httpErrors(404, "Contact not found in the Database"));
                response.msg = "Contact not found in the Database"
                return responseHelper.error(res, response)
            }
            log.info('contact fetched successfully from database')
            response.data = contact;
            response.msg = "Contact fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get contact with error::", err);
            // next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
            response.msg = "failed to get contact"
            return responseHelper.error(res, response)
        }
    }

}