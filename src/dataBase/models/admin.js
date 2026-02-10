"use strict";
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require("bcryptjs");
const mongooseDelete = require('mongoose-delete');
const config = require("../../config/environment");
/**
 * Creating Admin Schema Model
 */
const adminSchema = new Schema(
  {
    first_name: {
      type: String,
      trim: true,
      default: ''
    },
    last_name: {
      type: String,
      trim: true,
      default: ''
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    password: {
      type:String,
      required: true,
    },
    last_login: {
      type: String,
      default: "",
    },
    mobile_no: {
      type: Number, 
    },
    profilePic: {
      type: String,
      default: "",
    }
  },
  { timestamps: true }
);


/* Method to Encrypt Admin password before Saving to Database */

adminSchema.pre("save", function (next) {
  let admin = this;
  let salt = config.bcrypt.saltValue;
  if (!admin.isModified("password")) {                                  // only hash the password if it has been modified (or is new)
    return next();
  }
 
  bcrypt.genSalt(salt, function (err, salt) {                           // generate a salt
    if (err) return next(err);
    bcrypt.hash(admin.password, salt, function (err, hash) {            // hash the password with new salt
      if (err) return next(err);
      admin.password = hash;                                            // override the plain password with the hashed one
      next();
    });
  });
});

adminSchema.plugin(mongooseDelete, { overrideMethods: true });
module.exports = mongoose.model("Admin", adminSchema);
