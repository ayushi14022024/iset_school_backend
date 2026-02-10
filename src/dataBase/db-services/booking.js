'use strict';
const bookingModel = require('../models/booking');
const mongoose = require('mongoose');
let instance;
/*********************************************
 * METHODS FOR HANDLING BOOKING MODEL QUERIES
 *********************************************/
class Booking {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._bookingCntlr = bookingModel;
	}
	createBooking(Obj) {
		let model = new this._bookingCntlr(Obj);
		return model.save(Obj);
	}
	getEventDetailsByQuery(id, projection) {
		if (projection) {
			return this._bookingCntlr.findOne({ _id: id }, projection);
		}
		return this._bookingCntlr.findOne({ _id: id });
	}

	getUserEventDetailsByQuery(id, projection) {
		if (projection) {
			return this._bookingCntlr.find({ user_id: id }, projection).populate("user_id").populate("event_id");
		}
		
		return this._bookingCntlr.find({ user_id: id }).populate("user_id").populate("event_id");
	}

	async getBookingDetailsByQuery(query,params,pageInfo){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._bookingCntlr.find(query, params).skip(skip).limit(limit);
        const data = await this._bookingCntlr.find(query, params).populate("user_id").populate("event_id");
		const total = await bookingModel.countDocuments(query);
		return {data,total};
	 }
	
	 
	 getUserid_eventidEventDetailsByQuery(id, projection) {
		if (projection) {
	
			return this._bookingCntlr.find( id , projection).exec();
		}
		
		return this._bookingCntlr.find( id , projection).exec();
	}


	updateBookingDetailsById(obj, updatedObj) {
		return this._bookingCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateBookingByQuery(query, updatedObj, option) {
		return this._bookingCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteBookingById(contentId) {
		return this._bookingCntlr.findByIdAndDelete(contentId);
	}
}
module.exports = new Booking();
