const router = require('express').Router();
const reviewCntlr = require('../../../controller').adminReview;
const validateToken = require('../../../middleware/adminAuthentication');
const multer = require('../../../helpers/multer/multer');

const validator = require('../../../validator/custom-middleware/validator')



module.exports = () => {
    router.post('/addReviewData',validateToken,multer.uploadFile().single('image'), reviewCntlr.addReview);
    router.get("/getReviewById/:reviewId",validateToken, reviewCntlr.getReviewDataById);
    router.put("/updateReview/:reviewId", validateToken, multer.uploadFile().single('image'), reviewCntlr.updateReviewData);
    router.get("/getReviewList", validateToken, reviewCntlr.getReviewList);
    router.delete("/deleteReviewById/:reviewId",validateToken, reviewCntlr.deleteReviewData);
    return router
}   