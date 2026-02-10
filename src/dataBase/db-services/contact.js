'use strict';
const contactModel = require('../models/contact');
let instance;

/* METHODS FOR HANDLING Contact MODEL QUERIES */

class Contact {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._contactCntlr = contactModel;
	}
	createContact(Obj) {
		let model = new this._contactCntlr(Obj);
		return model.save(Obj);
	}
	getContactDetailsById(query, projection) {
		if (projection) {
			return this._contactCntlr.findOne(query, projection);
		}
		return this._contactCntlr.findOne(query);
	}

	async getContactDetailsByQuery(query,params){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._contactCntlr.find(query, params).skip(skip).limit(limit);
		const data = await this._contactCntlr.find(query, params);
		const total = await contactModel.countDocuments(query);
		return {data,total};
	 }
	updateContactDetailsById(obj, updatedObj) {
		return this._contactCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateContactByQuery(query, updatedObj, option) {
		return this._contactCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteContactById(ContactId) {
		return this._contactCntlr.findByIdAndDelete(ContactId);
	}
}
module.exports = new Contact();
