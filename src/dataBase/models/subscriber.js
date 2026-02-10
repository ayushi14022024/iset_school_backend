'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * creating subscriber schema model
 */
const subscriberSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,       // Ensure email is unique
        trim: true,         // Remove whitespace
        lowercase: true,    // Convert email to lowercase
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address']      // Regular expression for email validation
      },
}, { timestamps: true });

subscriberSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('subscriber', subscriberSchema);
