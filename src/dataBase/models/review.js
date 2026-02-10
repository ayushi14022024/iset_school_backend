'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * Creating review schema model
 */
const reviewSchema = new Schema({
    full_name: {
        type: String,
        trim: true,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    title: {
        type: String, 
        default: "", 
        trim: true, 
    },
    company: {
        type: String, 
        default: "", 
        trim: true, 
    },
    description: {
        type: String, 
        required: true     
    },
    reviewer_img: {
        type: String, 
        default: ""
    }
}, { timestamps: true });

reviewSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('Review', reviewSchema);
