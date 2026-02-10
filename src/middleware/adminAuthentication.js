'use strict';
const jwtDecode = require('jsonwebtoken');
const responseHelper = require('../helpers/customResponse');
const config  = require('../config/environment');
const logger = require('../helpers/logger');
const log = new logger('MiddlewareController').getChildLogger();

/* SERVICE FOR HANDLING ADMIN AUTH TOKEN AUTHENTICATION */

module.exports = (req, res, next) => {
	let reqHeaders = req.get('Authorization');          /* Method to Authenticate Admin token */
	let responseData = {};
	try {
		let adminAuthToken = reqHeaders.split(' ')[1];
		log.info('Received request for validating admin auth token',adminAuthToken);
		let decodedToken = jwtDecode.verify(adminAuthToken,config.adminJwtTokenInfo.secretKey);
		log.info('admin auth token extracted successfully with data:',decodedToken);
		req.admin = decodedToken;
		next();
	}catch(error) {
		log.error('failed to validate admin auth token with error::',error);
		responseData.msg = error.TokenExpiredError ? 'Token has been expired' : 'Unauthorized request';
		return responseHelper.unAuthorize(res, responseData);
	}
};