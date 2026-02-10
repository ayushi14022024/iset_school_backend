'use strict';
const jwt = require('jsonwebtoken');
const config = require('../../config/environment');
 
/* SERVICE FOR HANDLING JWT TOKEN GENERATION */
class JwtService {
	createJwtAuthenticationToken(tokenData) {                          /* Method to Generate sign new Jwt token using Json web token for user login */
		return jwt.sign(tokenData, config.jwtTokenInfo.JWT_SECRETKEY,
			{
				algorithm: config.jwtTokenInfo.algorithm,
				expiresIn: config.jwtTokenInfo.expiresIn,
				issuer: config.jwtTokenInfo.issuer,
				audience: config.jwtTokenInfo.audience
			});
	}
	
	createJwtVerificationToken(payload,verficationType) {             /* Method to Generate sign new Jwt token using Json web token for Email Verification */
		switch(verficationType) {
		case 'account':
			return jwt.sign(payload, config.emailTokenInfo.secretKey,
				{
					algorithm: config.emailTokenInfo.algorithm,
					expiresIn: config.emailTokenInfo.expiresIn,
					issuer: config.emailTokenInfo.issuer,
					audience: config.emailTokenInfo.audience
				});
		case 'password':
			return jwt.sign(payload, config.passwordResetTokenInfo.secretKey,
				{
					algorithm: config.passwordResetTokenInfo.algorithm,
					expiresIn: config.passwordResetTokenInfo.expiresIn,
					issuer: config.passwordResetTokenInfo.issuer,
					audience: config.passwordResetTokenInfo.audience
				});
		default:
			return 'Invalid jwt verification type';
		}
	}
	
	createJwtAdminAuthenticationToken(tokenData) {								/* Method to Generate sign new Jwt token using Json web token for admin login */
		return jwt.sign(tokenData,config.adminJwtTokenInfo.secretKey,
			{
				algorithm: config.adminJwtTokenInfo.algorithm,
				expiresIn: config.adminJwtTokenInfo.expiresIn,
				issuer: config.adminJwtTokenInfo.issuer,
				audience: config.adminJwtTokenInfo.audience
			});
	}
}
module.exports = JwtService;