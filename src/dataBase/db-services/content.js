'use strict';
const contentModel = require('../models/content');
let instance;
/*********************************************
 * METHODS FOR HANDLING CONTENT MODEL QUERIES
 *********************************************/
class Content {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._contentCntlr = contentModel;
	}
	createContent(Obj) {
		let model = new this._contentCntlr(Obj);
		return model.save(Obj);
	}
	getContentDetailsById(query, projection) {
		if (projection) {
			return this._contentCntlr.findOne(query, projection);
		}
		return this._contentCntlr.findOne(query);
	}

	async getContentDetailsByQuery(query,params,pageInfo){
		const {page,limit,skip} = pageInfo;
		const data = await this._contentCntlr.find(query, params).skip(skip).limit(limit);
		const total = await contentModel.countDocuments(query);
		return {data,total};
	 }
	updateContentDetailsById(obj, updatedObj) {
		return this._contentCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateContentByQuery(query, updatedObj, option) {
		return this._contentCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteContentById(contentId) {
		return this._contentCntlr.findByIdAndDelete(contentId);
	}
}
module.exports = new Content();
