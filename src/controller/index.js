/***************************
 * ROUTE CONTROLLER METHODS
 ***************************/
/**
 * All Admin Controller
 */
const adminAuthController = require('./admin/auth/index');
const adminUserController = require('./admin/user/user');
const adminDashbordController = require('./admin/common/common');
const adminProfileController = require('./admin/profile/profile');
const adminEventController = require('./admin/eventGallery/event');
const adminImageController = require('./admin/imageGallery/image');
const adminVideoController = require('./admin/videoGallery/video');
const adminProjectController = require('./admin/project/project');
const adminReviewController = require('./admin/reviews/review');
const adminBlogController = require('./admin/blogs/blogs');
const adminPressController = require('./admin/press/press');
const adminAboutController = require('./admin/about-us/about');
const adminServiceController = require('./admin/service/service');
const subscriberController = require('./admin/newsletter/newsLetter');
const consultationController = require('./admin/iset-consultation/index');


/**
 * All User Controller
 */
const userAuthController = require('./user/auth/index');
const userGalleryController = require('./user/gallery/gallery');
const userProfileController = require('./user/profile/profile');
const userCommonController  = require('./user/common/common');
const userServiceController = require('./user/service/service');


module.exports = {
    /**
     * All Admin Contollers
     */
    adminProfile:   adminProfileController,
    adminDashboard: adminDashbordController,
    adminAuth  : adminAuthController,
    adminUser  : adminUserController,
    adminEvent : adminEventController,
    adminImage : adminImageController,
    adminVideo : adminVideoController,
    adminProject: adminProjectController,
    adminBlog  : adminBlogController,
    aboutUs_team : adminAboutController,
    adminPress : adminPressController,
    adminReview: adminReviewController,
    adminServce: adminServiceController,
    subscriberController: subscriberController,
    consultationController: consultationController,

    /**
     * All User Controllers
     */
    userAuth: userAuthController,
    userGallery: userGalleryController,
    userProfile: userProfileController,
    userCommon:  userCommonController,
    userService: userServiceController,

};