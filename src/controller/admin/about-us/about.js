'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const multer = require('../../../helpers/multer/multer');
const teamModel = dbService.TeamMember;

module.exports = {
    createMember: async (req, res, next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            if (!req.file) {
                log.info('member image is required');
                // next(httpErrors(400,"member image is required."));
                response.msg =  'member image is required'
                return responseHelper.error(res, response)
            } 
                log.info('Image recieved ::',req.file)
                const imageUrl = await multer.uploadFileToS3(req.file)
                log.info('memeber_pic uploaded to aws S3 bucket',imageUrl);
                let ImageObj = {
                    member_name: req.body.member_name,
                    designation: req.body.designation,
                    about_member : req.body.about_member,
                    member_pic : imageUrl, 
                }
                const memberAdded  = await  teamModel.createMember(ImageObj)
                if (!memberAdded) {
                    log.info('Team member not added in DB , error while adding Image')
                    // next(httpErrors(400,"error while adding Images."));
                    response.msg =  'error while adding Images.'
                return responseHelper.error(res, response)
                }
                log.info('Team member added succesfully in Database')
                response.data = memberAdded
                response.msg = "Team member added successfully."
                return  sendResponse.success(res,response);
    
        } catch (err) {
            log.error("failed to add Team member with error::", err);
            next(err);  
        }
    },

  
    updateMmberData: async (req, res, next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            let query = {
                _id : req.params.memberId
            }
                let memberObj = {
                    member_name: req.body.member_name,
                    designation: req.body.designation,
                    about_member : req.body.about_member,
                }
                if (req.file) {
                    const picUrl = await multer.uploadFileToS3(req.file)
                    memberObj.member_pic = picUrl;
                }
                const updatedMember  = await  teamModel.updateTeamMmbrDetailsById(query,memberObj)
                if (!updatedMember) {
                    log.info('member  not added in DB , error while updating press data ')
                    response.msg = "erorr while updating team member data";
                    return sendResponse.error(res,response);
              }
            log.info('Team member data updated  succesfully in Database')
            response.data = updatedMember
            response.msg = "Data updated successfully"
            return  sendResponse.success(res,response);
            }catch (err) {
            log.error("failed to update press assets with error::", err);
            next(err);  
            }
  },

  getMmberList : async (req,res,next) => {
    try {   
        let query = {} ,response = {};
        log.info("request received for getting All press data",req.body);
        // const pageInfo = lib.checkPagination(req.query);
        const teamList = await teamModel.getTeamMmbrDetailsByQuery(query,'' , '');
        if (!teamList) {
        log.info('no press data  find in the dadabase ')
        response.data = []
        response.msg = "no press data found"
        return sendResponse.success(res,response)
        }
        response.data = {
            teamList : teamList.data,
            total : teamList.total
        };
        response.msg = "All member List data fetched successfully";
        return sendResponse.success(res,response);
    } catch (err) {
        log.error("failed to get memberList data  List with error::", err);
        next( err); 
    }
},

  getMmberDataById : async (req,res,next) => {
    try {
        let response = {} ;
        log.info("request received for get details of Image byID ",req.params.memberId);
        const pressData = await teamModel.getTeamMmbrDetailsById({_id : req.params.memberId});
        if (!pressData) {
        response.msg = "Error while fetching member  details."
        return sendResponse.error(res,response)
        }
        response.data = pressData;
        response.msg = "member details fetched successfully.";
        return sendResponse.success(res,response);
    } catch (err) {
        log.error("failed to get pressList with error::", err);
        next( err); 
    }
 },

deleteMmberData : async (req,res,next) => {
    try {
        log.info('request received for deleting Press')
        let response = {} ;
        let query = {
            _id : req.params.memberId
        }     
        let deltdPressData = await teamModel.deleteTeamMmbrById(query);
        if (!deltdPressData) {
            log.info('Member data  not found in the Database');
            throw new Error("Press data  not found in the Database")
        }
        log.info('member  data deleted successfully from database')
        response.data = deltdPressData;
        response.msg = "Data deleted successfully";
        return sendResponse.success(res,response);
    } catch (err) {
        log.error("failed to get pressList with error::", err);
        next( err); 
    }
}

}