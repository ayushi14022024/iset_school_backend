'use strict';
const logger = require("../../../helpers/logger");
const log = new logger('adminServiceController').getChildLogger();
const dbService = require("../../../dataBase/db-services");
const responseHelper = require('../../../helpers/customResponse');
const serviceModel = dbService.Service;
const serviceFeatureModel = dbService.ServiceFeature;

module.exports = {

    getAllWebsiteServiceList: async (req, res,next) => {
        try {
            let responseData = {};
            const query = {}
            const serviceList = await serviceModel.getServiceDetailsByQuery(query)
            if (!serviceList) {
                responseData.msg = "No Such service exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully";
            responseData.data = serviceList;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  service feature data with error::', error);
            next(error);
        }
    },

    getWebsiteServiceByID: async (req,res,next) => {
        try {
            let responseData = {};
            const id = req.params.id;
            const serviceDetails = await serviceModel.getServiceDetailsById(id);
            if (!serviceDetails) {
                responseData.msg = "No Such service exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = serviceDetails;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  service data with error::', error);
            next(err);
        }
    },

    getServiceFeatureList: async (req, res,next) => {
        try {
            let responseData = {};
            const query = {}
            const service = await serviceFeatureModel.getServiceFeatureByQuery(query)
            if (!service) {
                responseData.msg = "No Such service exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = service;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  service data with error::', error);
            next(err);
        }
    },

    getServiceFeatureListById: async (req, res,next) => {
        try {
            let responseData = {};
            const id = req.params.id;
            const service = await serviceFeatureModel.getServiceFeatureByQuery({service:id})
            if (!service.length) {
                responseData.msg = "No Such service exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = service;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  service data with error::', error);
            next(err);
        }
    },

    getserviceFeatureById: async (req, res,next) => {
        try {
            let responseData = {};
            const id = req.params.id;
            console.log("id-------- id", id)
            const service = await serviceFeatureModel.getServiceFeatureById(id);
            if (!service) {
                responseData.msg = "No Such service exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = service;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  service data with error::', error);
            next(err);
        }
    },

};