'use strict';
const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * creating Press schema model
 */
const pressSchema = new Schema({
    name: {
        type: String,
        trim: true,
        required: true,
    },
    press_assets: {
        type: String,
        trim: true,
        required: true,
    },
    press_link: {
        type: String,
        trim: true,
        required: true,
    }
  
}, { timestamps: true });

pressSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('Press', pressSchema);