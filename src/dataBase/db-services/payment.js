'use strict';
const paymentModel = require('../models/payment');
let instance;
/*********************************************
 * METHODS FOR HANDLING ADMIN MODEL QUERIES
 *********************************************/
class payment {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._paymentController = paymentModel;
	}
	async createpayment(paymentObj) {
		let model = new this._paymentController(paymentObj);
		return await model.save(paymentObj);
	}
	async getpaymentDetailsById(paymentId, projection) {
		if (projection) {
			return await  this._paymentController.findOne(paymentId ,projection);
		}
		return  await this._paymentController.findOne( paymentId);
	}

	async getpaymentDetailsByQuery(query,params,pageInfo){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._paymentController.find(query, params).skip(skip).limit(limit);
		const data = await this._paymentController.find(query, params);
		const total = await paymentModel.countDocuments(query);
		return {data,total};
	 }
	async updatepaymentDetailsById(paymentId, updatedObj) {
		return await  this._paymentController.findByIdAndUpdate(paymentId, { $set : updatedObj },{new : true});
	}
	async updatepaymentByQuery(query, updatedObj, option) {
		return await this._paymentController.updateMany(query, { $set: updatedObj }, option);
	}
	async deletepaymentById(paymentId) {
		return await this._paymentController.delete(paymentId);
	}
}
module.exports = new payment();
