'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * Creating vedio Schema Model
 */
const videoSchema = new Schema({
    name: {
        type: String,
        trim: true,
        required: true,
    },
    description: {
        type: String, 
        required: true     
    },
    video_url: {
        type: String,
        trim: true,
        required: true,
    },
    thumbnail_url: {
        type:String,
        default: ""
    },
    isPaid: {
        type: Boolean,
        default: false,
        // required: true,
    },
    is_publish: {
        type: Boolean,
        required: true
    },
    paymentIs_done :{
        type : Boolean,
        default:false
    },
    uploader : {
        type : String,
        required: true
    },
    price: {
        type: Number,
        default: 0,
    }
}, { timestamps: true });

videoSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('Video', videoSchema);
