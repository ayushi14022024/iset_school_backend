'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminNewsletterController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const subscriberModel = dbService.Subscriber;


module.exports = {
    // getSubscribersList: async (req, res, next) => {
    //     const { page = 1, limit = 10 } = req.query;
    //     const options = {
    //         page: parseInt(page),
    //         limit: parseInt(limit),
    //         sort: { _id: -1 }
    //     };
    //     try {
    //         const data = await subscriberModel.paginate({}, options);
    //         sendResponse.successResponse(res, data);
    //     } catch (error) {
    //         next(error);
    //     }
    // }

    getSubscribersList: async (req, res, next) => {
        try {
            let query = {} ,response = {} ;  
            const subscriberList = await subscriberModel.getSubscriberDetailsByQuery();
            if (!subscriberList) {
                next(httpErrors(400, 'error while fetching subscribers'));
            }
            const data = {
                subscribers: subscriberList.data,
                total: subscriberList.total
            };
            response.data = data;
            response.msg = "Subscribers fetched successfully.";
            sendResponse.success(res,response);
        } catch (error) {
            next(error);
        }
    },

    deleteSubscriber: async (req, res, next) => {
        try {
            let response = {} ; 
            const deletedSubscriber = await subscriberModel.deleteSubscriberById(req.params.id);
            if (!deletedSubscriber) {
                next(httpErrors(400,  'error while deleting subscriber'));
            }
            response.data = deletedSubscriber;
            response.msg = `Subscriber deleted successfully`;
            sendResponse.success(res, response);
        } catch (error) {
            next(error);
        }
    }

}