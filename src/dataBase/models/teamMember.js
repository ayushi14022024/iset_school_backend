'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseDelete = require('mongoose-delete');
/**
 * Creating About us team member Schema Model
 */
const teamSchema = new Schema({
    member_name: {
        type: String,
        trim: true,
        required: true,
    },
    designation: {
        type: String,
        trim: true,
        required: true,
    },
    member_pic: {
        type: [String],
        trim: true,
        required: true,
    },
    about_member: {
        type: String,
        trim: true,
        required: true,
    }
},{ timestamps: true });

teamSchema.plugin(mongooseDelete, { overrideMethods: true });
module.exports = mongoose.model('team', teamSchema);
