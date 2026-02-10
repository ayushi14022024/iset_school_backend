const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;

/**
 * Project Schema
 */
const projectSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    title: {
        type: String,
        default: "",
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    project_link: {
        type: String,
        default: ""
    },
    pressAssts: [{
        type: String,
        trim: true
    }],
    pressLink: [{
        type: String,
        trim: true
    }],
    imgtitle: {
        type: String,
        trim: true,
        default: ""
    },
    from_date: {
        type: Date,
        default: "" // Adjust default value based on your requirement
    },
    to_date: {
        type: Date,
        default: "" // Adjust default value based on your requirement
    },
    images: [{
        type: String,
        trim: true
    }],
    prjct_img: [{
        type: String,
        trim: true,
    }],
    marketing_videos: [{
        type: String,
        trim: true
    }]
}, { timestamps: true });

// Custom validation to check if both pressLink and pressAssts are either both present or both absent
projectSchema.path('pressLink').validate(function (value) {
    return !(this.pressLink.length !== 0 && this.pressAssts.length === 0) && !(this.pressLink.length === 0 && this.pressAssts.length !== 0);
}, 'Both pressLink and pressAssts must be either both present or both absent');

// Enable soft delete
projectSchema.plugin(mongooseDelete, { overrideMethods: true });

module.exports = mongoose.model('Project', projectSchema);
