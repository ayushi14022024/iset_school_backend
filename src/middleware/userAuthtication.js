'use strict';
const passport = require('passport');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const logger = require('../helpers/logger');
const log = new logger('MiddlewareController').getChildLogger();
const responseHelper = require('../helpers/customResponse');  // Replace with your response helper library
const config = require('../config/environment');
const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: config.jwtTokenInfo.JWT_SECRETKEY,
  audience: config.jwtTokenInfo.audience,
  issuer: config.jwtTokenInfo.issuer,
};

passport.use(new JwtStrategy(jwtOptions, (jwtPayload, done) => {
	console.log("\n\n\n\n jwtPayloadjwtPayloadjwtPayload",jwtPayload);
  // Example of verifying the user (replace with your own logic)
  if (jwtPayload && jwtPayload.sub) {
    return done(null, { id: jwtPayload.sub, username: jwtPayload.username });
  } else {
    return done(null, false);
  }
}));

module.exports = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, function(error, user, info) {
    if (error) {
      log.error('Failed to validate JWT token with error:', error);
      return responseHelper.error(res, { msg: 'Failed to process request' });
    }

    if (!user) {
      log.error('Failed to extract JWT token info with error:', info);
      return responseHelper.unAuthorize(res, { msg: 'Unauthorized request' });
    }

    log.info('Token extracted successfully with data:', user);
    req.user = user;
    next();
  })(req, res, next);
};
