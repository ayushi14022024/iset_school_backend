'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
/**
 * Creating Notification Schema Model
 */
const notificationSchema = new Schema({
    title: {
        type: String,
        default: "",
        trim: true,
        require: true,
    },
    type: {
        type: String,
        enum: ["0","1","2","3","4","5"],
        default: "0",       
        require: true,
    },
    userId: {
        type: mongoose.SchemaTypes.ObjectId,
		ref: 'Users'
    },
    bookingId: {
        type: mongoose.SchemaTypes.ObjectId,
		ref: 'Bookinginfo'
    },
    message: {
        type: String,
        default: "",
        trim: true,
        require: true,
    },
    isRead:{
        type: Boolean,
        default: false,
    },  
    isClear:{
        type: Boolean,
        default: false,
    },    
    isActive:{
        type: Boolean,
        default: true,
    },
    createdAt: { type: Date, default: Date.now, index: { expires: 300 } }
},{ timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
