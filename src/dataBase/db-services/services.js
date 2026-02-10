'use strict';
const serviceModel = require('../models/services');
const mongoose = require('mongoose');
let instance;
/*********************************************
 * METHODS FOR HANDLING SERVICE MODEL QUERIES
 *********************************************/
class Service {
	constructor() {
		//if service instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._serviceController = serviceModel;
	}
	createService(serviceObj) {
		let model = new this._serviceController(serviceObj);
		return model.save(serviceObj);
	}
	getServiceDetailsByQuery(query,projection = {}){
		return this._serviceController.find(query, projection);
	} 

	async  getServiceDetailsById(serviceId) {
		const service = await this._serviceController.aggregate([
			{ $match: {
				_id: new mongoose.Types.ObjectId(serviceId)  }
			},
			{
			  $lookup: {
				from: 'service_features',
				localField: '_id',
				foreignField: 'service_id',
				as: 'features'
			  }
			}
		  ]).exec();

		  const features = service[0].features.map(val => ({
			title: val.title,
			description: val.description,
			featured_img: val.featured_img
			// Add more properties as needed
		  }));

		  return { ...service[0], features };
	  }

	updateServiceDetailsById(serviceId, updatedObj) {
		return this._serviceController.findByIdAndUpdate(serviceId, { $set : updatedObj });
	}
	updateServiceByQuery(query, updatedObj, option) {
		return this._serviceController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteServiceById(serviceId) {
		return this._serviceController.findByIdAndRemove(serviceId);
	}
}
module.exports = new Service();
