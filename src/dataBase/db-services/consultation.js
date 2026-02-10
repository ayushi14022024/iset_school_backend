'use strict';
const consultationModel = require('../models/consultation');
let instance;

/* METHODS FOR HANDLING CONSULTATION MODEL QUERIES */

class Consultation {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._consultationCntlr = consultationModel;
	}
	createConsultation(Obj) {
		let model = new this._consultationCntlr(Obj);
		return model.save(Obj);
	}
	getConsultationDetailsById(query, projection) {
		if (projection) {
			return this._consultationCntlr.findOne(query, projection);
		}
		return this._consultationCntlr.findOne(query);
	}

	async getConsultationDetailsByQuery(query,params,pageInfo){
		const {page,limit,skip} = pageInfo;
		const data = await this._consultationCntlr.find(query, params).skip(skip).limit(limit);
		const total = await consultationModel.countDocuments(query);
		return {data,total};
	 }
	updateConsultationDetailsById(obj, updatedObj) {
		return this._consultationCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateConsultationByQuery(query, updatedObj, option) {
		return this._consultationCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteConsultationById(ConsultationId) {
		return this._consultationCntlr.findByIdAndDelete(ConsultationId);
	}
}
module.exports = new Consultation();
