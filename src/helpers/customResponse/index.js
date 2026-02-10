'use strict';
/* SERVICE FOR HANDLING API RESPONSE */

module.exports = {
	success: (res, body = { msg:'Action completed successfully',data: {} }) => {        /* Helper Method to handle API success Response */
	return res.status(200).send({
			status: true,
			message: body.msg,
			result: body.data
		});
	},
	error: (res, body = { msg: 'failed to process request' }) => {                  /* Helper Method to handle API error Response */
		return res.status(403).send({
			status: false,
			message: body.msg
		});
	},
	unAuthorize: (res, body = { msg:'unauthorize request' }) => {                   /* Helper Method to handle API unauthorize Response */
		return res.status(401).send({
			status: false,
			message: body.msg
		});
	},
	internalError : (res, body = { msg: 'Internal Server Error' }) => {                  /* Helper Method to handle API error Response */
		return res.status(500).send({
			status: false,
			message: body.msg
		});
	},
};