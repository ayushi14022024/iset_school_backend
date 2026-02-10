'use strict';
const sgMail = require('@sendgrid/mail');
const nodeMailer = require('nodemailer') 
const config = require('../../config/environment');
const AWS = require("aws-sdk");


const transporter = nodeMailer.createTransport({
	host: "smtp.gmail.com",
	port: 465,
	secure: true,
	auth: {
	  user: "tripathi22101shikha@gmail.com",
	  pass: "kmqc jsdv jihn lbwe",
	},
  });
  
module.exports = {
	sendEmail: async (emailBody) => {
		try {
			let emailInfo = {
				from: 'tripathi22101shikha@gmail.com', 		// sender address
				to: emailBody.recipientsAddress, 			// list of receivers
				subject: emailBody.subject, 				// Subject line
				html: emailBody.body
			};
			const data =  await transporter.sendMail(emailInfo);
			return data
		}
		catch(error) {
			return error;
		}
	},
	sendSignupEmail:async (emailBody) => {
		try {
			// send mail with defined transport object
			let emailInfo = {
				from: 'support@mishmash.com', // sender address
				to: 'mishmash.com@gmail.com', // list of receivers
				subject: emailBody.subject, // Subject line
				html: emailBody.body
			};
			sgMail.send(emailInfo);
			return true;
		}
		catch(error) {
			return error;
		}
	},

	sendOtp: async (mobileNo, msg) => {
		return new AWS.SNS({ apiVersion: "2020-6-10" })
			.publish({
				Message: msg,
				PhoneNumber: "+91" + mobileNo,
			})
			.promise();
	}
};
