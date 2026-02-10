'use strict';
const featureModel = require('../models/servicesFeature');
let instance;
/*********************************************
 * METHODS FOR HANDLING SERVICE-FEATURE MODEL QUERIES
 *********************************************/
class ServiceFeature {
	constructor() {
		//if service instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._featureCntlr = featureModel;
	}
	createServiceFeature(serviceObj) {
		let model = new this._featureCntlr(serviceObj);
		return model.save(serviceObj);
	}
	getServiceFeatureByQuery(query,projection = {}){
		return this._featureCntlr.find(query, projection).populate('service_id');
	} 

	getServiceFeatureById(serviceId, projection) {
		if (projection) {
			return this._featureCntlr.findOne({ _id: serviceId }, projection);
		}
		return this._featureCntlr.findOne({ _id: serviceId }).populate('service_id');
	}
	updateServiceFeatureById(serviceId, updatedObj) {
		return this._featureCntlr.findByIdAndUpdate(serviceId, { $set : updatedObj });
	}
	updateServiceDeByQuery(query, updatedObj, option) {
		return this._featureCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteServiceDeById(serviceId) {
		return this._featureCntlr.findByIdAndDelete(serviceId);
	}
}

module.exports = new ServiceFeature();
