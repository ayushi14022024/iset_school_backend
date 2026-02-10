'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * creating Blog schema model
 */
const blogSchema = new Schema({
    blog_name: {
        type: String,
        trim: true,
        required: true,
    },
    blog_link: {
        type: String, 
        required: true     
    },
    written_by : {
        type: String,
        trim: true,
        required: true,
    },
    blog_pic : {
        type: [String],
        required: true  
    }
}, { timestamps: true });

blogSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('Blog', blogSchema);
