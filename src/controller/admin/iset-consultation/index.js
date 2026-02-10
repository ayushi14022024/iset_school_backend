'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const consultationModel = dbService.Consultation;
const contactModel = dbService.Contact;
const sendResponse = require("../../../helpers/customResponse");

module.exports = {

    getConsulatationList : async (req,res,next) => {
        try {
            let query = {} ,response = {} ;  
            const consultationList = await consultationModel.getConsultationDetailsByQuery({},'',"");
            if (!consultationList) {
              response.msg = "no consulation  found"
              return sendResponse.success(res,response)
            }
            response.data = {
              users: consultationList.data,
              total: consultationList.total
            };
            response.msg = "Users fetched successfully";
            return sendResponse.success(res,response);
        } catch (error) {
            next(error)
        }
    },

    consulatationDetailsById : async (req,res,next)=>{
        try {
            log.info('request received for getting consultation Id ',req.params.id)
            let response = {}  , id = req.params.id;  
            const data = await consultationModel.getConsultationDetailsById({_id : req.params.id});
            console.log('\n\n\n\n 3838383838383838 datadatatatatatat',data);
            if (!data) {
                log.info('consultation data not found in the Database for ID ',id);
                next(httpErrors(400,`Content not found in the Database for Id ${id}`));
            }
            log.info('details fetched successfully from database')
            response.data = data;
            response.msg = "data fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get consultation data with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    deleteConsultation : async (req,res,next)=>{
        try {
            log.info('request received for deleting consultation Id ',req.params.id)
            let response = {}  , id = req.params.id;  
            const data = await consultationModel.deleteConsultationById({_id : req.params.id});
            if (!data) {
                log.info('consultation data not found in the Database for ID ',id);
                next(httpErrors(400,`Data not found in the Database for Id ${id}`));
            }
            log.info('consultation deleted successfully from database')
            response.data = data;
            response.msg = "Consultaion Deleted Successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get consultation data with error::", err);
            next(err); 
        }
    },

    getContactList : async (req,res,next) => {
        try {
            log.info('request received for getting contact list')
            let response = {} , query = {} ;
            const contact = await contactModel.getContactDetailsByQuery(query,'');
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
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    getContactById: async (req, res,next) => {
        try {
            log.info('request received for getting contact details by Id ',req.params.contactId)
            let response = {}  , contactId = req.params.contactId;  
            const contact = await contactModel.getContactDetailsById({_id : req.params.contactId});
            if (!contact) {
                log.info('contact not found in the Database for ID ',contactId);
                next(httpErrors(404, "Contact not found in the Database"));
            }
            log.info('contact fetched successfully from database')
            response.data = contact;
            response.msg = "Contact fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get contact with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    deleteContactRequestById : async (req,res,next)=>{
        try {
            log.info('request received for deleting contact Id ',req.params.id)
            let response = {}  , id = req.params.id;  
            const data = await contactModel.deleteContactById({_id : req.params.id});
            if (!data) {
                log.info('contact request data not found in the Database for ID ',id);
                next(httpErrors(400,`Data not found in the Database for Id ${id}`));
            }
            log.info('contact request deleted successfully from database')
            response.data = data;
            response.msg = "Contact request deleted  successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to delete contact data with error::", err);
            next(err); 
        }
    }

 }
