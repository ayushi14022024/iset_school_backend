const router = require('express').Router();
const userCntlr = require('../../../controller').userProfile;
const commonCtrlr = require('../../../controller').userCommon
const validateToken = require('../../../middleware/userAuthtication');
const validator = require('../../../validator/custom-middleware/validator')



module.exports = () => {
    router.post('/addUserRequest', userCntlr.addUserRequest);
    router.get('/getStaticContent',userCntlr.getstaticContent);
    router.get('/getAllPressData',userCntlr.allPressList);
    router.get('/getAllIset-member',userCntlr.allIsetMemberList);
    router.get('/getAllBlogs',userCntlr.allBlogsList);
    router.get('/getBlogById/:blogId',userCntlr.getBlogById);
    router.get('/getReviewlist',userCntlr.getReviewList);
    router.post('/book-event',validateToken,userCntlr.bookEvent);
    router.get('/getbookevent',validateToken,userCntlr.getbookEvent);
    router.get('/getallpaymentDetail',validateToken,userCntlr.getAllpaymentDetail);
    router.post('/newsletter/subscribe', userCntlr.addToNewsletter);
    router.get('/getProjectdetails',userCntlr.getprojectDetails);
    router.get('/getProjectdetailsById/:id',userCntlr.getprojectDetailsById);
    router.post('/create-payment-intent',validateToken,userCntlr.payment);

    return router
}