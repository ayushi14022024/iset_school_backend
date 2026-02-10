'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const multer = require('../../../helpers/multer/multer');
const blogModel = dbService.Blogs;


module.exports = {

    getBlogDetailsById: async (req, res, next) => {
        try {
            let response = {} ;  
            const blog = await blogModel.getBlogDetailsById({_id:req.params.blogId});
            if (!blog) {
                response.msg = "no blog found"
                return sendResponse.success(res,response)
            }
            response.data = blog;
            response.msg = "blog fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get blogList  with error::", err);
            next(err); 
        }
    },
    addBlogs: async (req, res, next) => {
        try {
            let response = {};
            
            log.info("request body received",req.body);
            if (!req.file) {
                log.info('Blog pic is required');
                // next(httpErrors(400,"Blog image is required."));
                response.msg =  'Blog pic is required'
                return responseHelper.error(res, response)
            } 
                log.info('Blog pic recieved ::',req.file)
                const imageUrl = await multer.uploadFileToS3(req.file)
                log.info('Blog_pic uploaded to aws S3 bucket',imageUrl);
                let blogObj = {
                    blog_name: req.body.blogName,
                    blog_link: req.body.blogLink,
                    written_by : req.body.writtenBy,
                    blog_pic : imageUrl, 
                }
                const memberAdded  = await  blogModel.createBlog(blogObj)
                if (!memberAdded) {
                    log.info('  blog not added in DB , error while adding Image')
                    // next(httpErrors(400,"error while adding Images."));
                    response.msg =  'error while adding Images.'
                    return responseHelper.error(res, response)
                }
                log.info('blog added succesfully in Database')
                response.data = memberAdded
                response.msg = "Blog added successfully."
                return  sendResponse.success(res,response);
    
        } catch (err) {
            log.error("failed to add Blog with error::", err);
            next(err);  
        }
    },

    getBlogsList: async (req, res, next) => {
        try {
            let query = {} ,response = {} ;  
            // const pageInfo = lib.checkPagination(req.query);
            const allBlogs = await blogModel.getBlogDetailsByQuery(query,'',"");
            if (!allBlogs) {
                response.msg = "no blog found."
                return sendResponse.success(res,response)
            }
            response.data = {
                blogs: allBlogs.data,
                total: allBlogs.total
            };
            response.msg = "Blogs fetched successfully.";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get blogList  with error::", err);
            next(err); 
        }
    },


    updateBlogById: async (req, res, next) => {
        try {
            let response = {} ;
            let query = {
                _id: req.params.blogId
            }
            let blogObj = {
                blog_name: req.body.blogName,
                blog_link: req.body.blogLink,
                written_by : req.body.writtenBy,
            }
            if (req.file) {
                const picUrl = await multer.uploadFileToS3(req.file)
                blogObj.blog_pic = picUrl;
            }
            const blog = await blogModel.updateBlogDetailsById(query, blogObj);
            response.data = blog;
            response.msg = "Blog updated successfully.";
            return sendResponse.success(res, response);
        } catch (err) {
            log.error("failed to update blog with error::", err);
            next(err);
        }
    },
    
    deleteBlogById: async (req, res, next) => {
        try {
            let response = {} ;
            const deletedBlog = await blogModel.deleteBlogById({ _id: req.params.blogId });
            if (!deletedBlog) {
                log.info('blog with given id did not exist in the DB ')
                // next(httpErrors(400, { "apiStatus": "Failure", "msg": err.message }));
                response.msg =  'blog with given id did not exist.'
                return responseHelper.error(res, response)
            }
            response.data = deletedBlog;
            response.msg = `Blog deleted successfully.`;
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to delete blog with error::", err);
            next(err);
        }
    }
    
}