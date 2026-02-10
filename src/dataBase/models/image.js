'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseDelete = require('mongoose-delete');
/**
 * Creating Image Schema Model
 */
const ImageSchema = new Schema({
    name: {
        type: String,
        trim: true,
        required: true,
    },
    description: {
        type: String,
        trim: true,
        required: true,
    },
    image_url: {
        type: [String],
        trim: true,
        required: true,
    },
    isPaid: {
        type: Boolean,
        default: false,
        // required : true
    },
    price : {
        type: Number,
        default: 0
    },
    paymentIs_done :{
        type : Boolean,
        default:false
    }
},{ timestamps: true });

ImageSchema.plugin(mongooseDelete, { overrideMethods: true });
module.exports = mongoose.model('Image', ImageSchema);
