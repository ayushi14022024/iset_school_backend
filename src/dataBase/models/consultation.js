'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * creating Consultation schema model
 */
const consultationSchema = new Schema({
    full_name: {
        type: String,
        trim: true,
        required: true,
    },
    email: {
        type: String, 
        trim: true,
        required: true     
    },
    mobile_no: {
        type: String,
        trim: true,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        // required: true
    },
    consultnt_query: {
        type: String,
        trim: true,
        required: true
    },
    date:{
        type: String,
        trim: true,
        required: true
    }
}, { timestamps: true });

consultationSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('iset_consultation', consultationSchema);
