"use strict";
const userModel = require("../models/user");
let instance;

/* METHODS FOR HANDLING USER MODEL QUERIES */

class User {
    constructor() {
        if (instance) {                             //if user instance already exists then return
            return instance;
        }
        this.instance = this;
        this._userController = userModel;
    }
    createUser(userObj) {
        let model = new this._userController(userObj);
        return model.save(userObj);
    }
    
    async getAllUsers(query,params,pageInfo){
		const { page,limit,skip} = pageInfo;
		const data = await this._userController.find(query, { password: 0 }).sort({ createdAt: -1 }).skip(skip).limit(limit);
		const total = await userModel.countDocuments(query);
		return {data,total};
	 }

    getUserDetailsById(obj, projection) {
        if (projection) {
            return this._userController.findOne(obj, projection);
        }
        return this._userController.findOne(obj);
    }
   async getUserDetailsByQuery(query) {  
        const projection = { access_token:0 ,deleted:0};
        return  await this._userController.findOne(query, projection);
    }

    updateUserDetailsById(userId, updatedObj) {
        const option = { upsert: false ,new: true ,projection: { user_password: 0,access_token:0 ,deleted:0} };
        return this._userController.findByIdAndUpdate(userId, { $set: updatedObj },option);
    }
    updateUserByQuery(query, updatedObj, option) {
        return this._userController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteUserById(userId) {
        return this._userController.delete(userId);
    }
}
module.exports = new User();