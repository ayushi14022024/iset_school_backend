// 'use strict';

// const exp = require('express');
// const path = require('path');
// const httpErrors = require('http-errors');
// const swaggerUI = require('swagger-ui-express');
// const responseHelper = require('../helpers/customResponse');
// const adminUserRoutes = require('./admin/user/user');
// const adminAuthRoutes = require('./admin/auth/index');
// const adminProfileRoutes = require('./admin/profile/profile');
// const adminImagesRoutes = require('./admin/imageGallery/image');
// const adminVideosRoutes = require('./admin/videoGallery/video');
// const adminEventsRoutes = require('./admin/event/event');
// const adminDashBoardRoutes = require('./admin/common/common');
// const adminSubscriberList = require('./admin/newsLetter/newsLetter');
// const adminPress = require('./admin/press/press');
// const userGalleryRoutes = require('./user/gallery/gallery');
// const userAuthRoutes = require('./user/auth/index');
// const userProfileRoutes = require('./user/profile/profile');
// const consultation = require('./user/consultation/consultation');
// const userCommonRoutes = require('./user/common/common');
// const adminProjectRoutes = require('./admin/project/project');
// const adminAboutus = require('./admin/about-us-team/team');
// const adminBlogs = require('./admin/blogs/blogs');
// const adminReviews = require('./admin/reviews/review');
// const config = require('../config/environment');
// const adminService = require('./admin/service/service');
// const userService = require('./user/service/service');
// const adminIsetConsulation = require('./admin/iset-consultation/consltation');
// const { getSwaggerSpecs } = require('../utils/swaggerConfig/swaggerConfig');


// const specs = getSwaggerSpecs();

// module.exports = (app) => {

//   app.set("view engine", "ejs");
//   app.use(exp.static(path.join(__dirname, "../../nw_website")));



//   app.use(exp.static(path.join(__dirname, "../../public/admin-panel")))
//   app.get(
//     "/admin-panel/*",
//     exp.static(path.join(__dirname, "../../public", "admin-panel"), {
//       maxAge: "1y",
//     })
//   );

//   // ---- SERVE APLICATION PATHS ---- //
//   app.all("/admin-panel/*", function (req, res) {
//     res.status(200).sendFile(path.join(__dirname, "../../public", "admin-panel", "index.html"));
//   });

//   // app.get('/iset_web', (req, res) => {

//   //   res.sendFile(path.join(__dirname, '../../nw_website','index.html'));
//   // });

//   //  app.all('/iset_web/*', (req, res) => {
//   //   res.sendFile(path.join(__dirname, '../../nw_website','index.html'));
//   // });
//   app.get('/', (req, res) => {

//     res.sendFile(path.join(__dirname, '../../nw_website','index.html'));
//   });

//    app.all('/*', (req, res) => {
//     res.sendFile(path.join(__dirname, '../../nw_website','index.html'));
//   });


//   app.use((req, res, next) => {
//     res.setHeader('Access-Control-Allow-Origin', '*');
//     res.setHeader(
//       'Access-Control-Allow-Methods',
//       'GET, POST, DELETE, PUT, PATCH, OPTIONS'
//     );
//     res.setHeader(
//       'Access-Control-Allow-Headers',
//       'Content-Type, Authorization, token'
//     );
//     res.setHeader('Content-Security-Policy', "script-src 'self' 'unsafe-eval' 'unsafe-inline'");
//     next();
//   });


//   // Handling Admin and User Routes with the defined path for usage
//   app.use(`${config.api_versions.v1}/auth`, adminAuthRoutes(app));
//   app.use(`${config.api_versions.v1}/profile`, adminProfileRoutes(app));
//   app.use(`${config.api_versions.v1}/admin`, adminUserRoutes(app));
//   app.use(`${config.api_versions.v1}/admin`, adminImagesRoutes(app));
//   app.use(`${config.api_versions.v1}/admin`, adminVideosRoutes(app))
//   app.use(`${config.api_versions.v1}/admin`, adminEventsRoutes(app))
//   app.use(`${config.api_versions.v1}/admin`, adminDashBoardRoutes(app))
//   app.use(`${config.api_versions.v1}/admin`, adminProjectRoutes(app));
//   app.use(`${config.api_versions.v1}/admin`, adminPress(app));
//   app.use(`${config.api_versions.v1}/admin`, adminAboutus(app));
//   app.use(`${config.api_versions.v1}/admin`, adminBlogs(app));
//   app.use(`${config.api_versions.v1}/admin`, adminReviews(app));
//   app.use(`${config.api_versions.v1}/admin`, adminService(app));
//   app.use(`${config.api_versions.v1}/admin`, adminSubscriberList(app));
//   app.use(`${config.api_versions.v1}/admin`, adminIsetConsulation(app));


//   // Handling User Routes with the defined path for usage
//   app.use(`${config.api_versions.v1}/user-auth`, userAuthRoutes(app));
//   app.use(`${config.api_versions.v1}/gallery`, userGalleryRoutes(app));
//   app.use(`${config.api_versions.v1}/userProfile`, userProfileRoutes(app));
//   app.use(`${config.api_versions.v1}/consulations`, consultation(app));
//   app.use(`${config.api_versions.v1}/user`, userCommonRoutes(app));
//   app.use(`${config.api_versions.v1}/service`, userService(app));
 
//   /**
//    * Handling Static Files3
//    * */




//   // app.get(
//   //   "/web/*",
//   //   exp.static(path.join(__dirname, "../../public", "web"), {
//   //     maxAge: "1y",
//   //   })
//   // );

//   // // ---- SERVE APLICATION PATHS ---- //
//   // app.all("/web/*", function (req, res) {
//   //   res.status(200).sendFile(path.join(__dirname, "../../public", "web", "index.html"));
//   // });

//   /**************** loading swagger routes ********************************/
//   app.get("/api/v1/api-docs/swagger.json", function (req, res) {
//     res.setHeader("Content-Type", "application/json");
//     res.send(specs);
//   });
//   app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(specs, { explorer: true }));



//   /* Error handling middleware || Handling Undefined Routes {Put this route handler at the bottom} */
//   //   app.use("/",(err, req, res, next) => {
//   //     console.error(err);
//   //     if (err instanceof httpErrors.HttpError) {                // Check if it's an HTTP error from http-errors library
//   //       console.log("\n\n\n 8383838383 ",err); 
//   //       res.status(err.status).json({
//   //             apiStatus: 'Failure',
//   //             message: err.message
//   //         });
//   //     } else {
//   //         res.status(500).json({                               // If it's not an HTTP error, treat it as a 500 Internal Server Error
//   //             apiStatus: 'Failure',
//   //             msg: 'Internal Server Error'
//   //         });
//   //     }

//   // });

// };















'use strict';

const exp = require('express');
const path = require('path');
const httpErrors = require('http-errors');
const swaggerUI = require('swagger-ui-express');
const responseHelper = require('../helpers/customResponse');
const { getSwaggerSpecs } = require('../utils/swaggerConfig/swaggerConfig');

// Importing routes
const adminUserRoutes = require('./admin/user/user');
const adminAuthRoutes = require('./admin/auth/index');
const adminProfileRoutes = require('./admin/profile/profile');
const adminImagesRoutes = require('./admin/imageGallery/image');
const adminVideosRoutes = require('./admin/videoGallery/video');
const adminEventsRoutes = require('./admin/event/event');
const adminDashBoardRoutes = require('./admin/common/common');
const adminSubscriberList = require('./admin/newsLetter/newsLetter');
const adminPress = require('./admin/press/press');
const userGalleryRoutes = require('./user/gallery/gallery');
const userAuthRoutes = require('./user/auth/index');
const userProfileRoutes = require('./user/profile/profile');
const consultation = require('./user/consultation/consultation');
const userCommonRoutes = require('./user/common/common');
const adminProjectRoutes = require('./admin/project/project');
const adminAboutus = require('./admin/about-us-team/team');
const adminBlogs = require('./admin/blogs/blogs');
const adminReviews = require('./admin/reviews/review');
const adminService = require('./admin/service/service');
const userService = require('./user/service/service');
const adminIsetConsulation = require('./admin/iset-consultation/consltation');

const config = require('../config/environment');
const specs = getSwaggerSpecs();

module.exports = (app) => {
  // Set up view engine
  app.set("view engine", "ejs");

  // Static file serving
  app.use(exp.static(path.join(__dirname, "../../nw_website")));
  app.use(exp.static(path.join(__dirname, "../../public/admin-panel")));

  // CORS configuration
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, PUT, PATCH, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, token, Accept');
    res.setHeader('Content-Security-Policy', "script-src 'self' 'unsafe-eval' 'unsafe-inline'");
    next();
  });

  // Swagger setup
  app.get("/api/v1/api-docs/swagger.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(specs);
  });
  app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(specs, { explorer: true }));

  // Application routes for admin
  app.use(`${config.api_versions.v1}/auth`, adminAuthRoutes(app));
  app.use(`${config.api_versions.v1}/profile`, adminProfileRoutes(app));
  app.use(`${config.api_versions.v1}/admin`, adminUserRoutes(app));
  app.use(`${config.api_versions.v1}/admin`, adminImagesRoutes(app));
  app.use(`${config.api_versions.v1}/admin`, adminVideosRoutes(app));
  app.use(`${config.api_versions.v1}/admin`, adminEventsRoutes(app));
  app.use(`${config.api_versions.v1}/admin`, adminDashBoardRoutes(app));
  app.use(`${config.api_versions.v1}/admin`, adminProjectRoutes(app));
  app.use(`${config.api_versions.v1}/admin`, adminPress(app));
  app.use(`${config.api_versions.v1}/admin`, adminAboutus(app));
  app.use(`${config.api_versions.v1}/admin`, adminBlogs(app));
  app.use(`${config.api_versions.v1}/admin`, adminReviews(app));
  app.use(`${config.api_versions.v1}/admin`, adminService(app));
  app.use(`${config.api_versions.v1}/admin`, adminSubscriberList(app));
  app.use(`${config.api_versions.v1}/admin`, adminIsetConsulation(app));

  // Application routes for users
  app.use(`${config.api_versions.v1}/user-auth`, userAuthRoutes(app));
  app.use(`${config.api_versions.v1}/gallery`, userGalleryRoutes(app));
  app.use(`${config.api_versions.v1}/userProfile`, userProfileRoutes(app));
  app.use(`${config.api_versions.v1}/consulations`, consultation(app));
  app.use(`${config.api_versions.v1}/user`, userCommonRoutes(app));
  app.use(`${config.api_versions.v1}/service`, userService(app));

  // Serve application paths
  app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../nw_website', 'index.html'));
  });

  app.get("/admin-panel", exp.static(path.join(__dirname, "../../public", "admin-panel"), {
    maxAge: "1y",
  }));

  app.all("/admin-panel/*", (req, res) => {
    res.status(200).sendFile(path.join(__dirname, "../../public", "admin-panel", "index.html"));
  });

  app.all('/*', (req, res) => {
    res.sendFile(path.join(__dirname, '../../nw_website', 'index.html'));
  });

  // Error handling middleware
  app.use((err, req, res, next) => {
    console.error(err);
    if (err instanceof httpErrors.HttpError) {
      res.status(err.status).json({
        apiStatus: 'Failure',
        message: err.message
      });
    } else {
      res.status(500).json({
        apiStatus: 'Failure',
        msg: 'Internal Server Error'
      });
    }
  });
};
