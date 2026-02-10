'use strict';
/*
 * SERVICE FOR HANDLING MONGODB QUERIES
*/
module.exports = {
	Admin  		  : require('./admin'),
	User          : require('./user'),
	VedioGallery  : require('./vedio'),
	ImageGallery  : require('./image'),
	Event         : require('./event'),
	Content       : require('./content'),
	Project       : require('./project'),
	Contact       : require('./contact'),
	Blogs    	  : require('./blogs'),
	Consultation  : require('./consultation'),
	TeamMember    : require('./teamMembers'),
    Press         : require('./press'),
	Review        : require('./review'),
	Booking       : require('./booking'),
	Subscriber     : require('./subscriber'),
	Verification  : require('./verification'),
	Service  : require('./services'),
	ServiceFeature  : require('./serviceFeature'),
	Payment:require('./payment')
};
