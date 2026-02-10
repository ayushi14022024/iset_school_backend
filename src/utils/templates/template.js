'use strict';
const config = require('../../config/environment');
module.exports = {
	emailVerification: (data) => {
            let templateBody = `<h5>Hey ${data.name},</h5>
            <h4>Welcome to ISET SCHOOL,</h4>
            <br>Click the link below to verify your email!
            r<b><a style="text-decoration:none;line-height:100%;background:#7289DA;color:white;font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:15px;font-weight:normal;text-transform:none;margin:0px;" target="_blank" href='${config.BaseUrl}/api/v1/email/u/verification?type=${data.type}&token=${data.token}'>Verify Your Email</a>
            <br><p>This link will expire in 1 hour, so be sure to use it right away. Once you verify your email,  you can continue to log in.
            If you did not make this request, please ignore this email.</p>
            <br>Regards</br>
            <br>ISET SCHOOL</br>`;
		return templateBody; 
	},
      otpVerification: (data) => {
            const templateBody = `<h3>Hey ${data.name},</h5>
            <h4>Welcome to ISET SCHOOL,</h4>
            <br>Please use below OTP to verify your email ID<br><br>
            <h3><b>${data.otp}</b></h3>
            <br><p>This OTP will expire in 5 mins, so be sure to use it right away. Once you verify your email address, continue to log in.</p>
            If you did not make this request, please ignore this email.</p>
            <h4><br> Thanks & Regards</br><h4>
            <h4><br>Team ISET school</br></h4>`;
		return templateBody; 
	},
	passwordReset: (data) => {
		let templateBody = `<h2>Hey there ${data.name},</h2><br>Click the link below to change your password!
            <br><a style="text-decoration:none;line-height:100%;background:#7289DA;color:white;font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:15px;font-weight:normal;text-transform:none;margin:0px;" target="_blank" href='${data.link}'>change Password link</a>
            <br><p>This link will expire in 1 hour, so be sure to use it right away. Once you change your password, remember to log in again with your new password to continue using your account.
            If you did not make this request, please ignore this email.</p>
            <br> Thanks & Regards</br>
            <br>Team ISET SCHOOL website </br>`;
		return templateBody;
	},
      accountVerification: (data) => {
            const templateBody = `<h3>Hey ${data.name},</h5>
            <h4>Welcome to ISET SCHOOL,</h4>
            <br>Please cleck  below link  to verify your account <br><br>
            <h3><b><a style="text-decoration:none;line-height:100%;background:#7289DA;color:white;font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:15px;font-weight:normal;text-transform:none;margin:0px;" target="_blank" href='${data.resetLink}'>Verify Your Email</a></b></h3>
            <br><p>This link will expire in 10 mins, so be sure to use it right away. Once you verify your account, you can continue to log in.
            If you did not make this request, please ignore this email.</p>
            <br>Regards</br>
            <h4><br> Thanks & Regards</br><h4>
            <h4><br>Team ISET school</br></h4>`;
		return templateBody; 
	},
      eventBooking : (data) => {
            let templateBody = `<h4>Hey ${data.userData.user_name},</h4>you have got mail from ISET SCHOOL!
            <br><p>You have successfully booked the  ISET event </p>
            <br>Event Name: ${data.eventData.title},
            <br>Event Date: ${data.eventData.event_date},
            <br>Event Time: ${data.eventData.event_time},
            <br>Event Venue: ${data.eventData.event_address},
            <br><br>
            <br>If you have any queries, please feel free to contact us.</br>
            <h4><br> Thanks & Regards</br><h4>
            <h4>Team ISET school</h4>`;
		return templateBody;
      },
	contactUs: (data) => {
		let templateBody = `<h4>Hey Admin,</h4>you have got mail from one of your user!
            <br>from,
            <br>name:${data.name},
            <br>email:${data.email},
            <br>phone:${data.phone},
            <br>Message:<p>${data.message}</p>`;
		return templateBody;
      },
      uploadArt: (data) => {
            let templateBody = `<p>Dear ${data.name},</p>
            <h4 style="text-align: center">“Tamper-Proof Authenticity Proof”</h4>
            <br>
            <br>Title: ${data.title},
            <br>Name: ${data.name},
            <br>Proof of Ownership/Blockchain Proof: <a href="${data.proof}">${data.proof}</a>,
            <br>Art Type: ${data.type}
            <br>Issued By
            <br>Team Structure</p>`;
		return templateBody;  
      },
      buyArt: (data) => {
            let templateBody = `<p>Dear ${data.name},</p>
            <h4 style="text-align: center">“Tamper-Proof Ownership Proof”</h4>
            <br>
            <br>Title: ${data.title},
            <br>Name: ${data.name},
            <br>Proof of Ownership/Blockchain Proof: <a href="${data.proof}">${data.proof}</a>,
            <br>Art Type: ${data.type}
            <br>Issued By
            <br>Team Structure</p>`;
		return templateBody;  
      },
      
};