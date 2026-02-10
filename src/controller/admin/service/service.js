'use strict';
const logger = require("../../../helpers/logger");
const log = new logger('adminServiceController').getChildLogger();
const dbService = require("../../../dataBase/db-services");
const sendResponse = require('../../../helpers/customResponse');
const config = require('../../../config/environment');
const multer = require('../../../helpers/multer/multer');
const httpErrors = require('http-errors');
const serviceModel = dbService.Service;
const featureModel = dbService.ServiceFeature;

module.exports = {

    add_admin_service: async (req, res,next) => {
        try {
            let responseData = {};
            if (!req.file) {
                log.info('Service image is required');
                next(httpErrors(400,"service image is required."));
            } 
            const image = await multer.uploadFileToS3(req.file)
            const newImage = {
                service: req.body.service_name,
                service_image: image
            }
            const data = await serviceModel.createService(newImage)

            if (!data) {
                responseData.msg = "Service already exist."
                return sendResponse.error(res, responseData);
            }
            log.info('Service created in the database collection', data);
            responseData.msg = "Service created Successfully.";
            return sendResponse.success(res, responseData);

        } catch (err) {
            log.error('failed to create service with error::', err);
            next(err);
        }
    },

    get_admin_allservice: async (req, res) => {
        try {
            let responseData = {};
            const query = {}
            const service = await serviceModel.getServiceDetailsByQuery(query)
            if (!service) {
                responseData.msg = "No Such service exists"
                return sendResponse.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = service;
            return sendResponse.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  service data with error::', error);
            next(err);
        }
    },

    get_admin_single_service: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            console.log("id-------- id", _id)
            const service = await serviceModel.getServiceDetailsById(_id);
            if (!service) {
                responseData.msg = "No Such service exists"
                return sendResponse.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = service;
            return sendResponse.success(res, responseData);
        } catch (err) {
            log.error('failed to fetch  service data with error::', err);
            next(err);
        }
    },

    delete_admin_service: async (req, res) => {
        try {
            log.info('Recieved request for delete service:', req.body);
            let responseData = {};
            const service = await serviceModel.deleteServiceById({_id : req.params._id});
            if (!service) {
                log.info('service not exist in the database collection', service);
                responseData.msg = "No Such service exists"
                return sendResponse.error(res, responseData);
            }
            log.info('service deleted from the database collection', service);
            responseData.msg = "Service Deleted Successfully .";
            responseData.data = service;
            return sendResponse.success(res, responseData);

        } catch (err) {
            log.error('failed to deleted  service data with error::', error);
            next(err);
        }
    },

    update_admin_service: async (req, res) => {
        try {
            log.info('Recieved request for add service:', req.body);
            let responseData = {};
            const _id = req.params._id
            const imageFiles = req.file;
           
            if (!imageFiles) {

                const updateservice = {
                    service: req.body.service_name
                   
                }
                const data = await serviceModel.updateServiceDetailsById(_id, updateservice);
                if (!data) {
                    responseData.msg = "Service not Exist"
                    return sendResponse.error(res, responseData);
                }
                log.info('service updated in the database collection', data);
                responseData.data = data;
                responseData.msg = "Service updated Successfully.";
                return sendResponse.success(res, responseData);
    


            }else{
                const image = await multer.uploadFileToS3(req.file)
                const updateservice = {
                    service: req.body.service_name,
                    service_image: image
                }
                const data = await serviceModel.updateServiceDetailsById(_id, updateservice);
                if (!data) {
                    responseData.msg = "Service not Exist"
                    return sendResponse.error(res, responseData);
                }
                log.info('service updated in the database collection', data);
                responseData.data = data;
                responseData.msg = "Service updated Successfully.";
                return sendResponse.success(res, responseData);
    
            }

        } catch (error) {
            log.error('failed to update service with error::', error);
            next(err)
        }
    },



    // service feature -management 
    addServiceFeature: async (req, res,next) => {
        log.info("request body received",req.body);
        try {
            let response = {};
            if (!req.file) {
                log.info('feature image is required');
                next(httpErrors(400,"service image is required."));
            } 
            const imageUrl = await multer.uploadFileToS3(req.file)
            const addData = {
                title: req.body.name,
                description: req.body.description,
                service_id: req.body.serviceId,
                featured_img: imageUrl
            }
            const featureAdded = await featureModel.createServiceFeature(addData);
            if (!featureAdded) {
                log.info('unable to  add service feature in DB , error while adding service feature');
                next(httpErrors(400,"error while adding service feature."));
            }
            log.info('Service fature added succesfully.')
            response.data = featureAdded
            response.msg = "Service feature added succesfully."
            return  sendResponse.success(res,response);

        } catch (err) {
            log.error('failed to create service detail with error::', error);
            next(err);
        }
    },

    updateServiceFeature: async (req, res,next) => {
        try {
            let response = {};
            
            log.info("request body for updating feature is received",req.body);
            let query = {
                _id : req.params.id
            }
            let updateObj = {
                title : req.body.name, 
                description: req.body.description,
                service_id: req.body.serviceId  
            }
            if (req.file) {
                const imgUrl = await multer.uploadFileToS3(req.file);
                updateObj.featured_img = imgUrl
            }
            const updatedData  = await featureModel.updateServiceDeByQuery(query,updateObj)
            if (!updatedData) {
                log.info('feature not updated in DB , error while adding review image & link')
                response.msg = "Error while updating service  feature ";
                return sendResponse.error(res,response);
            }
            log.info('Service feature updated  succesfully in Database.')
            response.data = updatedData
            response.msg = "Service feature updated successfully."
            return  sendResponse.success(res,response);
            }catch (err) {
            log.error("failed to update feature service  with error::", err);
            next(err);  
            }
    
    },

    getServiceFeatureList: async (req, res,next) => {
        try {
            let responseData = {};
            const query = {}
            const serviceId = req.params.id

            const service = await featureModel.getServiceFeatureByQuery({service_id:serviceId});

            if (service.length === 0) {
                responseData.msg = "No Such service exists"
               next(httpErrors(400,"No Such service exists"));
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = service;
            return sendResponse.success(res, responseData);
        } catch (err) {
            log.error('failed to fetch  service data with error::', err);
            next(err);
        }
    },

    getFeatureById: async (req, res,next) => {
        try {
            let responseData = {};
            const id = req.params.id;
            const serviceFeature = await featureModel.getServiceFeatureById(id);
            if (!serviceFeature) {
               next(httpErrors(400,"No Such service exists"));
            }
            responseData.msg = "Data Fetched Successfully .";
            responseData.data = serviceFeature;
            return sendResponse.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  service feature data with error::', error);
            next(error);
        }
    },

    deleteServiceFeatureById: async (req, res,next) => {
        try {
            let responseData = {};
            const id = req.params.id;
            const service = await featureModel.deleteServiceDeById(id);
            if (!service) {
                responseData.msg = "No Such service exists"
                return sendResponse.error(res, responseData);
            }
            responseData.msg = "service Deleted Successfully .";
            return sendResponse.success(res, responseData);

        } catch (error) {
            log.error('failed to Deleted  service feature data with error::', error);
            next(error)
        }
    },
};