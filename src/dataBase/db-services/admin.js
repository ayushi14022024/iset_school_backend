'use strict';
const adminModel = require('../models/admin');
let instance;
/*********************************************
 * METHODS FOR HANDLING ADMIN MODEL QUERIES
 *********************************************/
class Admin {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._adminController = adminModel;
	}
	async createAdmin(adminObj) {
		let model = new this._adminController(adminObj);
		return await model.save(adminObj);
	}
	async getAdminDetailsById(obj, projection) {
		if (projection) {
			return await this._adminController.findOne(obj, projection);
		}
		return await this._adminController.findOne(obj);
	}
	async getAdminDetailsByQuery(query,projection = {}){
		return await this._adminController.findOne(query, projection);
		
	}
	async updateAdminDetailsById(Id, updatedObj) {
		return  await this._adminController.findByIdAndUpdate(Id, { $set : updatedObj });
	}
	async updateAdminByQuery(query, updatedObj, option) {
		return await this._adminController.updateMany(query, { $set: updatedObj }, option);
	}
	async deleteAdminById(adminId) {
		return  await this._adminController.delete(adminId);
	}
}
module.exports = new Admin();
