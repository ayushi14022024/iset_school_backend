'use strict';
const projectModel = require('../models/projects');
let instance;

/* METHODS FOR HANDLING PROJECT MODEL QUERIES */

class Project {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._projectCntlr = projectModel;
	}
	createProject(Obj) {
		let model = new this._projectCntlr(Obj);
		return model.save(Obj);
	}
	getProjectDetailsById(query, projection) {
		if (projection) {
			return this._projectCntlr.findOne(query, projection);
		}
		return this._projectCntlr.findOne(query);
	}

	async getProjectDetailsByQuery(query,params){
		// const { page,limit,skip} = pageInfo;
		// const data = await this._projectCntlr.find(query, params).skip(skip).limit(limit);
		const data = await this._projectCntlr.find(query, params);
		const total = await projectModel.countDocuments(query);
		return { data,total };
	 }
	updateProjectDetailsById(obj, updatedObj) {
		return this._projectCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateProjectByQuery(query, updatedObj, option) {
		return this._projectCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteProjectById(ProjectId) {  
		return this._projectCntlr.delete(ProjectId);
	}
}
module.exports = new Project();
