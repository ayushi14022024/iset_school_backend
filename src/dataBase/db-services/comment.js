'use strict';
const commentModel = require('../models/Comment');
let instance;

/* METHODS FOR HANDLING Comment MODEL QUERIES */

class Comment {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._commntCntlr = commentModel;
	}
	createComment(Obj) {
		let model = new this._commntCntlr(Obj);
		return model.save(Obj);
	}
	getCommentDetailsById(query, projection) {
		if (projection) {
			return this._commntCntlr.findOne(query, projection);
		}
		return this._commntCntlr.findOne(query);
	}

	async getCommentDetailsByQuery(query,params,pageInfo){
		const {page,limit,skip} = pageInfo;
		const data = await this._commntCntlr.find(query, params).skip(skip).limit(limit);
		const total = await commentModel.countDocuments(query);
		return {data,total};
	 }
	updateCommentDetailsById(obj, updatedObj) {
		return this._commntCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateCommentByQuery(query, updatedObj, option) {
		return this._commntCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteCommentById(CommentId) {
		return this._commntCntlr.findByIdAndDelete(CommentId);
	}
}
module.exports = new Comment();
