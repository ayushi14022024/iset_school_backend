const router = require('express').Router();
const blogCntlr = require('../../../controller').adminBlog;
const validateToken = require('../../../middleware/adminAuthentication')
const validator = require('../../../validator/custom-middleware/validator')
const multer = require('../../../helpers/multer/multer');


module.exports = () => {
    router.post('/addBlog',validateToken,multer.uploadFile().single('blog_img'), blogCntlr.addBlogs);
    router.get("/getBlogList", validateToken, blogCntlr.getBlogsList);
    router.get("/blogDetailById/:blogId", validateToken, blogCntlr.getBlogDetailsById);
    router.put("/updateBlog/:blogId", validateToken,multer.uploadFile().single('blog_img'), blogCntlr.updateBlogById);
    router.delete("/deleteBlog/:blogId", validateToken, blogCntlr.deleteBlogById);

    return router
}