'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * Creating content Schema Model
 */
const contentSchema = new Schema({
    title: {
        type: String,
        trim: true,
        required: true,
    },
    short_description: {
        type: String,
        trim: true,
        required: true,
    },
    description: {
        type: String,
        trim: true,
        required: true,
    },
},{ timestamps: true });

module.exports = mongoose.model('Content', contentSchema);