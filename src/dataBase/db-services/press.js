'use strict';
const pressModel = require('../models/press');
const mongoose = require('mongoose');
let instance;

/* METHODS FOR HANDLING PRESS MODEL QUERIES */

class Press {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._pressCntlr = pressModel;
	}
	createPress(Obj) {
		let model = new this._pressCntlr(Obj);
		return model.save(Obj);
	}
	async getPressDetailsById(id, projection) {
		if (!mongoose.Types.ObjectId.isValid(id)) {
			return "invlaid mongoose id";
		}

		console.log("\n\n\n\n  282828282828 id, projection",id, projection);
		if (projection) {
		  return await this._pressCntlr.findOne({ _id: new mongoose.Types.ObjectId(id)}, projection);
		}
		return await this._pressCntlr.findOne({ _id: new mongoose.Types.ObjectId(id) });
	  }
	  

	async getPressDetailsByQuery(query,params = {} ,pageInfo){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._pressCntlr.find(query, params).skip(skip).limit(limit);
		const data = await this._pressCntlr.find(query, params);
		const total = await pressModel.countDocuments(query);
		return {data,total};
	 }
	updatePressDetailsById(obj, updatedObj) {
		return this._pressCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updatePressByQuery(query, updatedObj, option) {
		return this._pressCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deletePressById(PressId) {
		return this._pressCntlr.findByIdAndDelete(PressId);
	}
}
module.exports = new Press();
