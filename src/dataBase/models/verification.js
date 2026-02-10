'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
/**
 * Creating Verification Schema Model
 */
const VerificationSchema = new Schema({
	token: {
		type: String,
		required: true,
		trim: true,
		unique: true
	},
	otp: {
		type: Number,
		default: 0
	},
	attempts: {
		type: Number,
		default: 0
	},
	email : {
		type: String,
        required: true
	},
    role : {
        type: String,
        required: true,
		enum: ['user','admin']
    },
	verification_type: {
		type: String,
		required: true,
		enum: ['email','password','mobile']
	},
	createdAt: { type: Date, default: Date.now, index: { expires: 300 } }
},{ timestamps:  true});

module.exports = mongoose.model('Verification', VerificationSchema);
