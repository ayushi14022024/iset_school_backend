"use strict";
const verificationModel = require("../models/verification");
let instance;

/* METHODS FOR HANDLING USER MODEL QUERIES */

class Verification {
    constructor() {
        if (instance) {                             //if user instance already exists then return
            return instance;
        }
        this.instance = this;
        this._verifnController = verificationModel;
    }
    async createVerficn(Obj) {
        try {
          let model = new this._verifnController(Obj);
      
          // Save the new instance to the database
          const response = await model.save(Obj);
      
          console.log('Create Verification Success:', response);
          
          // Return the response
          return response;
        } catch (error) {
          console.log('\n\n\n\n\n 303030303030 Create Verification Error:', error);
      
          // Re-throw the error to propagate it to the calling code
          throw error;
        }
      }
      
    getAllVerficn(query) {
        return this._verifnController.find(query, { password: 0 });
    }
    getVerficnDetailsByQuery(query, projection = {}) {
        return this._verifnController
          .find(query, projection)
          .sort({ createdAt: -1 })          // Sort by createdAt in descending order
          .limit(1)                        // Limit the result to 1 record
          .exec();
      }
      

    updateVerficnDetailsById(userId, updatedObj) {
        const option = { upsert: false ,new: true };
        return this._verifnController.findByIdAndUpdate(userId, { $set: updatedObj },option);
    }
    updateVerficnByQuery(query, updatedObj, option) {
        return this._verifnController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteVerficnById(userId) {
        return this._verifnController.findByIdAndDelete(userId);
    }
}
module.exports = new Verification();