'use strict';
const teamModel = require('../models/teamMember');
let instance;

/* METHODS FOR HANDLING TEAM MEMBER MODEL QUERIES */

class Team {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._teamMmbrCntlr = teamModel;
	}
	createMember(Obj) {
		let model = new this._teamMmbrCntlr(Obj);
		return model.save(Obj);
	}
	getTeamMmbrDetailsById(query, projection) {
		if (projection) {
			return this._teamMmbrCntlr.findOne(query, projection);
		}
		return this._teamMmbrCntlr.findOne(query);
	}

	async getTeamMmbrDetailsByQuery(query,params,pageInfo){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._teamMmbrCntlr.find(query, params).skip(skip).limit(limit);
		const data = await this._teamMmbrCntlr.find(query, params);
		const total = await teamModel.countDocuments(query);
		return {data,total};
	 }
	updateTeamMmbrDetailsById(obj, updatedObj) {
		return this._teamMmbrCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateTeamMmbrMany(query, updatedObj, option) {
		return this._teamMmbrCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteTeamMmbrById(memberId) {
		return this._teamMmbrCntlr.findByIdAndDelete(memberId);
	}
}
module.exports = new Team();
