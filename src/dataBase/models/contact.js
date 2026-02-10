'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * creating Contact schema model
 */
const contactSchema = new Schema({
    name: {
        type: String,
        trim: true,
        required: true,
    },
    email: {
        type: String, 
        trim: true,
        required: true     
    },
    subject: {
        type: String,
        trim: true,
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    help_request: {
        type: String,
        trim: true,
        required: true
    }
}, { timestamps: true });

contactSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('contact', contactSchema);
