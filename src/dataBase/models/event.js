'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');

const Schema = mongoose.Schema;
/**
 * Creating Event Schema Model
 */
const eventSchema = new Schema({
    title: {  type: String, default: "", trim: true, require: true },
    description: {  type: String, trim: true,   require: true,  },
    event_date: {  type: Date,  default: "",  trim: true,  require: true },
    event_address: {  type: String,  default: "",  trim: true,  require: true },
    event_time: {  type: String, default: "", trim: true, require: true },
    host_name : {  type: String, required:true, trim: true },
    event_images : { type: [String], trim: true, required: true},
    is_published : { type: Boolean, default: false, required: true },
    threshold_limit: { type:Number, default:0, required:false },
    currentBookingCnt: { type: Number, default: 0 },    
},{ timestamps: true });

eventSchema.plugin(mongooseDelete, { overrideMethods: true });
module.exports = mongoose.model('Event', eventSchema);
