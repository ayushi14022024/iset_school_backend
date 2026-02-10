'use strict';
const reviewModel = require('../models/review');
let instance;
/*********************************************
 * METHODS FOR HANDLING REVIEW MODEL QUERIES
 *********************************************/
class Review {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._reviewCntlr = reviewModel;
	}
	createReview(Obj) {
		let model = new this._reviewCntlr(Obj);
		return model.save(Obj);
	}
	getReviewDetailsById(query, projection) {
		if (projection) {
			return this._reviewCntlr.findOne(query, projection);
		}
		return this._reviewCntlr.findOne(query);
	}

	async getReviewDetailsByQuery(query,params,pageInfo){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._reviewCntlr.find(query, params).skip(skip).limit(limit);
        const data = await this._reviewCntlr.find(query, params);
		const total = await reviewModel.countDocuments(query);
		return {data,total};
	 }
	updateReviewDetailsById(obj, updatedObj) {
		return this._reviewCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateReviewByQuery(query, updatedObj, option) {
		return this._reviewCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteReviewById(contentId) {
		return this._reviewCntlr.findByIdAndDelete(contentId);
	}
}
module.exports = new Review();
