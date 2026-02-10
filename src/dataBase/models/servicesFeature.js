"use strict";
const mongoose = require("mongoose");
const mongooseDelete = require('mongoose-delete');
const Schema = mongoose.Schema;
/**
 * Creating service feature schema Model
 */
const serviceFeatureSchema = new Schema(
  {
    title: {
      type: String,
      trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    featured_img: {
      type: String,
      default: ""
    },
    service_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'service' // Assuming 'Service' is the model name for your service schema
  }
  },
  { timestamps: true } 
);

serviceFeatureSchema.plugin(mongooseDelete, { overrideMethods: true });
module.exports = mongoose.model("service_feature", serviceFeatureSchema);