'use strict';
const eventModel = require('../models/event');
let instance;
/*********************************************
 * METHODS FOR HANDLING ADMIN MODEL QUERIES
 *********************************************/
class Event {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._eventController = eventModel;
	}
	async createEvent(eventObj) {
		let model = new this._eventController(eventObj);
		return await model.save(eventObj);
	}
	async getEventDetailsById(eventId, projection) {
		if (projection) {
			return await  this._eventController.findOne(eventId ,projection);
		}
		return  await this._eventController.findOne( eventId);
	}

	async getEventDetailsByQuery(query,params,pageInfo){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._eventController.find(query, params).skip(skip).limit(limit);
		const data = await this._eventController.find(query, params);
		const total = await eventModel.countDocuments(query);
		return {data,total};
	 }
	async updateEventDetailsById(eventId, updatedObj) {
		return await  this._eventController.findByIdAndUpdate(eventId, { $set : updatedObj },{new : true});
	}
	async updateEventByQuery(query, updatedObj, option) {
		return await this._eventController.updateMany(query, { $set: updatedObj }, option);
	}
	async deleteEventById(eventId) {
		return await this._eventController.delete(eventId);
	}
}
module.exports = new Event();
