'use strict';
const subscriberModel = require('../models/subscriber');
let instance;

/*
 * METHODS FOR HANDLING SUBSCRIBER MODEL QUERIES
 */

class Subscriber {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._subscriberCntlr = subscriberModel;
	}
	createSubscriber(Obj) {
		let model = new this._subscriberCntlr(Obj);
		return model.save(Obj);
	}
	getSubscriberDetailsById(query, projection) {
		if (projection) {
			return this._subscriberCntlr.findOne(query, projection);
		}
		return this._subscriberCntlr.findOne(query);
	}

	async getSubscriberDetailsByQuery(query,params,pageInfo){
		// const {page,limit,skip} = pageInfo;
        // const data = await this._subscriberCntlr.find(query, params).skip(skip).limit(limit);
		const data = await this._subscriberCntlr.find(query, params);
		const total = await subscriberModel.countDocuments(query);
		return {data,total};
	 }
	updateSubscriberDetailsById(obj, updatedObj) {
		return this._subscriberCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateSubscriberByQuery(query, updatedObj, option) {
		return this._subscriberCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteSubscriberById(SubscriberId) {
		return this._subscriberCntlr.findByIdAndDelete(SubscriberId);
	}
}
module.exports = new Subscriber();
