'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
const bcrypt = require('bcryptjs');
const config = require('../../config/environment');
/**
 * Creating User Schema Model
 */
const userSchema = new Schema({
    user_name: {
        type: String,
        trim: true,
    },
    access_token: {
        type: String,
        default: '',
        expires: {
            type: Date,
            default: () => new Date(Date.now() + 10 * 60 * 1000) // 10 minutes in milliseconds
        }
    },
    user_email: {
        type: String,
        required: true,
        trim: true,
        unique: true,           // if emails should be unique across users
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    user_password: {
        type: String,
        default: '',
        trim: true,
    },
    is_verified: {
        type: Boolean,
        default: false,
    },
    agreedToTerms: {
        type: Boolean,
        // default: false,
    },
    mobile_no: {
        type: String,
        trim: true,
    },
    is_active : {
        type: Boolean,
        default: true,
    },
    address: {
        type: String,
        trim: true,
    }
}, { timestamps: true });

userSchema.pre('save', function(next) {                  /* Method to Encrypt User password before Saving to Database */
    let user = this;
    let salt = config.bcrypt.saltValue;
    if (!user.isModified('user_password')) {             // only hash the password if it has been modified (or is new)
        return next();
    }
    
    bcrypt.genSalt(salt, function(err, salt) {                      // generate a salt
        if (err) return next(err);
        bcrypt.hash(user.user_password, salt, function(err, hash) {              // hash the password with new salt
            if (err) return next(err);
            user.user_password = hash;                  // override the plain password with the hashed one
            next();
        });
    });
});

userSchema.index({ location: '2dsphere' });
userSchema.plugin(mongooseDelete, { overrideMethods: true });
module.exports = mongoose.model('User', userSchema);