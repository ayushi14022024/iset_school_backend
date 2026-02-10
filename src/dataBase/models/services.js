"use strict";
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
/**
 * Creating service Schema Model
 */
const ServiceSchema = new Schema(
  {
    service: {
      type: String,
      trim: true,
    },
    service_image: {
      type: String,
      default: ""
    }
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);
module.exports = mongoose.model("service", ServiceSchema);