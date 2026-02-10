'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const contactModel = dbService.Contact;
const userModel = dbService.User;
const pressModel = dbService.Press;


module.exports = { 
    addContact: async (req, res,next) => {
        log.info('Recieved request for   add contact for help :', req.body);
        let responseData = {};
        try {
            const userId = req.user.sub;
            const userData = await userModel.getUserDetailsByQuery({ _id: userId });
            if (!userData) {
               next(httpErrors(400, 'User account not found,Please sign-in !'));
            }
            const addObj  = {
                name : req.body.name,
                email : req.body.email,
                subject : req.body.subject,
                help_description : req.body.help_description,
                userId : userId,
             }
            const updatedData = await contactModel.createContact(addObj);
            if (updatedData) {
            responseData.data = updatedData;
            responseData.msg = 'Contact  added successfully.';
            sendResponse.success(res,responseData);
            }
            } catch (err) {
              log.error('failed to add contact with error::', err);
              next(err);
        }

    },

    allPressList: async (req, res,next) => {
        try {
            log.info('request received for getting all press data list')
            let response = {} , query = {} ;
            const pressData = await pressModel.getPressDetailsByQuery(query);
            if (!pressData) {
                log.info('no press find in the dadabase ')
                response.data = []
                response.msg = "no press data  found"
                return sendResponse.success(res,response)
            }
            response.data = {
                press : pressData.data,
                total : pressData.total
            };
            response.msg = "press data  fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get press data  with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

}