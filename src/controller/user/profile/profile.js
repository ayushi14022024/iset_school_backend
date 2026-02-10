'use strict';
const stripe = require('stripe')('');

const logger = require("../../../helpers/logger");
const log = new logger("userProfileController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const bcrypt = require('bcryptjs');
const config = require('../../../config/environment');
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const userModel = dbService.User;
const contentModel = dbService.Content;
const consultationModel = dbService.Consultation;
const contactModel = dbService.Contact;
const pressModel = dbService.Press;
const teamModel = dbService.TeamMember;
const blogModel = dbService.Blogs;
const reviewModel = dbService.Review;
const bookingModel = dbService.Booking;
const eventModel = dbService.Event;
const paymentModel= dbService.Payment;
const projectModel = dbService.Project;
const videoModel = dbService.VedioGallery;
const imageModel = dbService.ImageGallery;
const subscriberModel = dbService.Subscriber;
const templates = require("../../../utils/templates/template");
const emailService = require("../../../helpers/sendEmail");
let _comparePassword = (reqPassword, userPassword) => {
    return new Promise((resolve, reject) => {
        //compare password with bcrypt method, password and hashed password both are required
        bcrypt.compare(reqPassword, userPassword, function(err, isMatch) {
            if (err) reject(err);
            resolve(isMatch);
        });
    });
};

let _createHashPassword = async (password) => {
    let salt = config.bcrypt.saltValue;
    const saltpass = await bcrypt.genSalt(salt);
    // now we set user password to hashed password
    let hashedPassword = await bcrypt.hash(password, saltpass);
    return hashedPassword;
};

module.exports = {
    userDetail: async (req, res) => {
        let reqObj = req.body;
        log.info('Recieved request for User Login:', reqObj);
        let responseData = {} , projection = { user_password: 0,access_token:0 ,deleted:0};
        try {
            let query = {
                _id: req.user.sub
            }
            let getUser = await userModel.getUserDetailsByQuery(query,projection);
            if (!getUser) {
                log.info("User account not found or Invalid Credentials.");
                responseData.msg = "Invalid Credentials!!!";
                return sendResponse.error(res, responseData);
            }
            log.info('userDetails found in the database:', getUser);
            responseData.msg = ` User details fetched successfully .`;
            responseData.data = getUser;
            return sendResponse.success(res, responseData);

        } catch (err) {
            log.error('failed to get user details with error::', err);
            console.error(err);
            next( err);
        }
    },

    updateProfile: async (req, res,next) => {
        let reqObj = req.body;
        log.info('Recieved request for User Update profile:', reqObj);
        const id = req.user.sub;
        let responseData = {};
        try {
            let updateObj = {
                user_name : reqObj.user_name,
                mobile_no : reqObj.mobile_no,
                address   : reqObj.address
            }
            const getUser = await userModel.updateUserDetailsById(id,updateObj);
            if (!getUser) {
                responseData.msg = "User account not found or Invalid Credentials.";
                return sendResponse.error(res, responseData);
            }
            responseData.msg = `Profile updated successfully ${getUser.user_name}.`;
            responseData.data = getUser;
            return sendResponse.success(res, responseData);
        } catch (err) {
            log.error('failed to get user signup with error::', error);
            console.error(err);
            next( err.message);
        }
    },

    changePassword: async (req, res,next) => {
        log.info('Recieved request for User  change password:', req.body);
        let responseData = {};
        try {
            const userId = req.user.sub;
            const userData = await userModel.getUserDetailsByQuery({ _id: userId });
            if (!userData) {
                throw new Error("User account not found!");
            }
            const isCurrentPasswordValid = await _comparePassword(req.body.old_password, userData.user_password);
            if (!isCurrentPasswordValid) {
                responseData.msg = `Invalid old password.`;
                return sendResponse.error(res, responseData);
            }
            const compareNewAndOld = await _comparePassword(req.body.new_password, userData.user_password);
            if (compareNewAndOld) {
                responseData.msg = `New password must be different from old password.`;
                return sendResponse.error(res, responseData);
            }
            const queryObj  = {
                user_password : await _createHashPassword(req.body.new_password)
             }
            const updatedData = await userModel.updateUserDetailsById(req.user.sub,queryObj);
            if (updatedData) {
            responseData.data = updatedData;
            responseData.msg = 'Password changed successfully.';
            sendResponse.success(res,responseData);
            }
            } catch (err) {
              log.error('failed to change password with error::', err);
              next(err);
          }
    },

    addConsultaion: async (req, res,next) => {
        console.log("here............");
        log.info('Recieved request for User  add consultaion:', req.body);
        let responseData = {};
        try {
            // const userId = req.user.sub;
            // const userData = await userModel.getUserDetailsByQuery({ _id: userId });
            // if (!userData) {
            //    next(httpErrors(400, 'User account not found,Please sign-in !'));
            // }
            console.log(req.body.date,"date...........");
            const addObj  = {
                full_name : req.body.full_name,
                email : req.body.email,
                mobile_no : req.body.mobile_no,
                address : req.body.address,
                consultnt_query : req.body.user_query,
                date:req.body.date
             }

            const updatedData = await consultationModel.createConsultation(addObj);
            if (updatedData) {
            responseData.data = updatedData;
            responseData.msg = 'Consultation added successfully.';
            sendResponse.success(res,responseData);
            }
            } catch (err) {
              log.error('failed to add consultaion with error::', err);
              next(err);
        }

    },

    addUserRequest: async (req, res,next) => {
        console.log(req.body);
        log.info('Recieved request for User help  query :', req.body);
        let responseData = {};
        try {
            const addObj  = {
                name : req.body.name,
                email : req.body.email,
                subject : req.body.subject,
                help_request : req.body.help_request,
             }
            const updatedData = await contactModel.createContact(addObj);
            if (updatedData) {
            responseData.data = updatedData;
            responseData.msg = 'your request added successfully.';
            sendResponse.success(res,responseData);
            }
            } catch (err) {
              log.error('failed to add contact with error::', err);
              next(err);
        }
    },
    
    getstaticContent: async (req, res,next) => {
        try {
            log.info('request received for getting content')
            let response = {} , query = {} ;
            const content = await contentModel.getContentDetailsByQuery(query,'','');
            if (!content) {
                log.info('no content find in the dadabase ')
                response.data = []
                response.msg = "no content found"
                return sendResponse.success(res,response)
            }
            response.data = {
                content : content.data,
                total : content.total
            };
            response.msg = "Content fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get content with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },
    allPressList: async (req, res,next) => {
        try {
            log.info('request received for getting all press data list')
            let response = {} , query = {} ;
            const pressData = await pressModel.getPressDetailsByQuery(query);
            if (!pressData) {
                log.info('no press find in the dadabase ')
                response.data = []
                response.msg = "no press data  found"
                return sendResponse.success(res,response)
            }
            response.data = {
                press : pressData.data,
                total : pressData.total
            };
            response.msg = "press data  fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get press data  with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    allIsetMemberList: async (req, res,next) => {
        try {
            log.info('request received for getting all IsetMember data list')
            let response = {} , query = {} ;
            const IsetMemberData = await teamModel.getTeamMmbrDetailsByQuery(query);
            if (!IsetMemberData) {
                log.info('no IsetMember found in the dadabase ')
                response.data = []
                response.msg = "no IsetMember data  found"
                return sendResponse.success(res,response)
            }
            response.data = {
                IsetMembers : IsetMemberData.data,
                total : IsetMemberData.total
            };
            response.msg = "IsetMember data  fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get IsetMember data  with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    allBlogsList: async (req, res,next) => {
        try {
            log.info('request received for getting all blog data list')
            let response = {} , query = {} ;
            const blogData = await blogModel.getBlogDetailsByQuery(query);
            if (!blogData) {
                log.info('no blog found in the dadabase ')
                response.data = []
                response.msg = "no blog data  found"
                return sendResponse.success(res,response)
            }
            response.data = {
                blog : blogData.data,
                total : blogData.total
            };
            response.msg = "blog data  fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get blog data  with error::", err);
            next(httpErrors(404, { "apiStatus": "Failure", "msg": err.message })); 
        }
    },

    getBlogById: async (req, res,next) => {
        try {
            let response = {} ;
            const blog = await blogModel.getBlogDetailsById({ _id: req.params.blogId });
            if (!blog) {
                log.info('blog with given id did not exist in the DB ')
                next(httpErrors(400, { "apiStatus": "Failure", "msg": err.message }));
            }
            response.data = blog;
            response.msg = `Blog fetched successfully.`;
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get blog with error::", err);
            next(err);
        }
    },

    getReviewList: async (req, res,next) => {
        try {
            let response = {} , query = {} ;
            const reviewData = await reviewModel.getReviewDetailsByQuery(query);
            if (!reviewData) {
                log.info('no review data  find in the dadabase ')
                response.data = []
                response.msg = "no review data found"
                return sendResponse.success(res,response)
            }
            response.data = {
                review : reviewData.data,
                total : reviewData.total
            };
            response.msg = "All review data fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get review data  List with error::", err);
            next( err); 
        }
    },

    bookEvent: async (req, res,next) => {
        try {
            let response = {} ;
            const event_id = req.body.event_id;
            const user_id = req.user.sub;
            const eventData = await eventModel.getEventDetailsById({ _id: event_id });
            if (!eventData) {
                log.info('event with given id did not exist in the DB ')
                next(httpErrors(400, { "apiStatus": "Failure", "msg": err.message }));
                
            }

            const query = {
                user_id: user_id,
                event_id: { $in: event_id } // Match any event_id in the array
              };
          
            
            const userEventData = await bookingModel.getUserid_eventidEventDetailsByQuery(query);
            
            
            console.log(userEventData,"userEventData............");
            if (userEventData.length!=0) {
              log.info('User has already booked the event');
            //   return next(httpErrors(400, { "apiStatus": "Failure", "msg": "User has already booked the event" }));
            response.msg = `User has already booked the event.`;
            return sendResponse.error(res,response)
        }
         

            let postObj = {
                user_id ,
                event_id
            }
            
            const booking = await bookingModel.createBooking(postObj);
            if (!booking) {
                log.info('error while booking event')
                next(httpErrors(400, { "apiStatus": "Failure", "msg": err.message }));
            }

            const userData = await userModel.getUserDetailsById({ _id: user_id });
            let templateBody = {
                userData,
                eventData
            };
            let emailBody = {
                recipientsAddress: userData.user_email,
                subject: 'ISET Event Booking',
                body: templates.eventBooking(templateBody)
            };
            let emailInfo = await emailService.sendEmail(emailBody);
            if (!emailInfo) {
                log.info('error while sending email')
                next(httpErrors(400, { "apiStatus": "Failure", "msg": err.message }));
            }
            response.data = booking;
            response.msg = `Event booked successfully.`;
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to book event with error::", err);
            next(err);
        }
    },

    getbookEvent: async (req, res,next) => {
        try {
            let response = {} , query = {} ;
            const BookData = await bookingModel.getBookingDetailsByQuery(query);
            if (!BookData) {
                log.info('no review data  find in the dadabase ')
                response.data = []
                response.msg = "no event booking data found"
                return sendResponse.success(res,response)
            }
            response.data = {
                book : BookData.data,
                total : BookData.total
            };
            response.msg = "All Event booking data fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get review data  List with error::", err);
            next( err); 
        }
    },

    addToNewsletter: async (req, res,next) => {
        try {
            let response = {} ;
            const email = req.body.email;
            
            // Check if the email already exists in the database
            const existingSubscriber = await subscriberModel.getSubscriberDetailsById({ email });
            if (existingSubscriber) {
                log.info('subscriber already exist in the DB ')
                next(httpErrors(400, 'Email already subscribed'));
            }
            const newsletter = await subscriberModel.createSubscriber({ email });
            if (!newsletter) {
                log.info('error while adding newsletter')
                next(httpErrors(400, { "apiStatus": "Failure", "msg": 'error while adding to newsletter' }));
            }
            response.data = newsletter;
            response.msg = `you have successfully subscribed to our Newsletter`;
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to add newsletter with error::", err);
            next(err);
        }
    },

    userBookedEvents: async (req, res,next) => {
        try {
            let response = {} ;
            const userId = req.user.sub; 
            console.log('\n\n\n\n userId',userId);
            const bookedEvent = await bookingModel.getUserEventDetailsByQuery(userId );
            // console.log(bookedEvent,"bookedEvent...........");
            if (!bookedEvent) {
                log.info('no event data  find in the dadabase ')
                response.data = []
                response.msg = "you have not booked any event"
                return sendResponse.success(res,response)
            }
         
            response.data = bookedEvent;
           
            response.msg = `booked event fetched successfully `;
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to add newsletter with error::", err);
            next(err);
        }
    },
    getprojectDetails: async (req, res,next) => {
        try {
            let response = {} ;
            const projectData = await projectModel.getProjectDetailsByQuery({});
            if (!projectData) {
                log.info('no project data  find in the dadabase ')
                response.data = []
                response.msg = "no project data found"
                return sendResponse.success(res,response)
            }
            response.data = projectData;
            response.msg = "All project data fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get project data  List with error::", err);
            next( err); 
        }
    },

    getprojectDetailsById: async (req, res,next) => {
        try {
            let response = {} ;
            const projectData = await projectModel.getProjectDetailsById({_id:req.params.id});
            if (!projectData) {
                log.info('no project data  found in the dadabase ')
                response.data = []
                response.msg = "no project data found"
                return sendResponse.success(res,response)
            }
            response.data = projectData;
            response.msg = " Data fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get project data with error::", err);
            next( err); 
        }
    },
//   payment:async(req,res,next)=>{
//     console.log("a gyee...............");
//     console.log(req.body);
//     console.log(  req.user.sub);
 
//     const userId = req.user.sub;
//     let response = {} ;
  
//     try {
//        const updatedDocs = {};
//         const query = { _id : req.body.id };
      

// const paymentIntent = await stripe.paymentIntents.create({
//           amount: req.body.amount*100,
//           currency: 'usd',
       
//         });
//     console.log(paymentIntent,"paymentIntent........");


//     let postObj = {
//         user_id: req.user.sub ,
//         data_id:req.body.id,
//         amount:req.body.amount,
//         trans_id:paymentIntent.id
//     }
    
//     const payment = await paymentModel.createpayment(postObj);
//     if (!payment) {
//         log.info('error while payment')
//         next(httpErrors(400, { "apiStatus": "Failure", "msg": err.message }));
//     }
//      const clientSecret = paymentIntent.client_secret;
//     console.log(clientSecret,"clientSecret..................");

//     const imageDoc = await imageModel.findOne(query);
//     const videoDoc = await videoModel.findOne(query);

//     if (imageDoc) {
//         // Update image model
//         updatedDocs.paymentIs_done = true;
//         const imageUpdatedData = await imageModel.updateImageDetailsById(query, updatedDocs);
//     } else if (videoDoc) {
//         // Update video model
//         updatedDocs.paymentIs_done = true;
//         const videoUpdatedData = await videoModel.updateVideoDetailsById(query, updatedDocs);
//     } else {
//         throw new Error("Invalid ID, neither image nor video found.");
//     }


//         response.data= clientSecret
//            response.msg = " Data fetched successfully";
//     return sendResponse.success(res,response);
//       } catch (error) {
//         response.msg = error.message;
//         return sendResponse.error(res, response);
    
//       }
//   },
 

payment : async (req, res, next) => {
    console.log("Payment process started...");
    console.log("Request body:", req.body);
    console.log("User ID:", req.user.sub);
  
    const userId = req.user.sub;
    let response = {};
  
    try {
      // Create a payment intent with Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount: req.body.amount * 100, // Stripe expects the amount in cents
        currency: 'usd',
      });
  
      console.log("Payment Intent:", paymentIntent);
  
      // Create a payment record in your database
      const postObj = {
        user_id: userId,
        data_id: req.body.id,
        amount: req.body.amount,
        trans_id: paymentIntent.id,
      };
  
      const payment = await paymentModel.createpayment(postObj);
      if (!payment) {
        console.error('Error while creating payment record');
        return next(httpErrors(400, { "apiStatus": "Failure", "msg": "Payment record creation failed." }));
      }
  
      const clientSecret = paymentIntent.client_secret;
      console.log("Client Secret:", clientSecret);
  
      // Query to find the document to update
      const query = { _id: req.body.id };
  
      // Attempt to update either the image or video document
      let updatedDocs = { paymentIs_done: true };
  
      const imageDoc = await imageModel.findOne(query);
      if (imageDoc) {
        await imageModel.updateImageDetailsById(query, updatedDocs);
      } else {
        const videoDoc = await videoModel.findOne(query);
        if (videoDoc) {
          await videoModel.updateVideoDetailsById(query, updatedDocs);
        } else {
          throw new Error("Invalid ID, neither image nor video found.");
        }
      }
  
      // Sending the client secret back to the client for further processing
      response.data = clientSecret;
      response.msg = "Data fetched successfully";
      return sendResponse.success(res, response);
  
    } catch (error) {
      console.error("Error during payment processing:", error.message);
      response.msg = error.message;
      return sendResponse.error(res, response);
    }
  },


getAllpaymentDetail: async (req, res,next) => {
    try {
        let response = {} , query = {} ;
        const userId = req.user.sub;
        const PaymentData = await paymentModel.getpaymentDetailsByQuery({user_id:userId});
     console.log(PaymentData);
        if (!PaymentData) {
            log.info('no review data  find in the dadabase ')
            response.data = []
            response.msg = "no payment data found"
            return sendResponse.success(res,response)
        }
        response.data = {
            payment : PaymentData.data,
            total : PaymentData.total
        };
        response.msg = "All Payment data fetched successfully";
        return sendResponse.success(res,response);
    } catch (err) {
        log.error("failed to get review data  List with error::", err);
        next( err); 
    }
},
}