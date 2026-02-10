'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * Creating Booking Schema Model
 */
const paymentSchema = new Schema({
    trans_id: {
        type: String,
        default: "",
        trim: true,
        require: true,
    },
    
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
		ref: 'User'
    },
    data_id: { 
        type: String,
        default: "",
        trim: true,
        require: true },  
    amount : {
            type: Number,
            default: 0
        }, 
},{ timestamps: true });

module.exports = mongoose.model('payment', paymentSchema);
