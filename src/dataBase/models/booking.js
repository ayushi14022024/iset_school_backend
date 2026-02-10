'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * Creating Booking Schema Model
 */
const bookingSchema = new Schema({
    title: {
        type: String,
        default: "",
        trim: true,
        require: true,
    },
    
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
		ref: 'User'
    },
    event_id: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event', 
        required: true },   
},{ timestamps: true });

module.exports = mongoose.model('booking', bookingSchema);
