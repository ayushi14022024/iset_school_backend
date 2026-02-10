'use strict';
const blogModel = require('../models/blog');
let instance;

/* METHODS FOR HANDLING BLOG MODEL QUERIES */

class Blog {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._blogCntlr = blogModel;
	}
	createBlog(Obj) {
		let model = new this._blogCntlr(Obj);
		return model.save(Obj);
	}
	getBlogDetailsById(query, projection) {
		if (projection) {
			return this._blogCntlr.findOne(query, projection);
		}
		return this._blogCntlr.findOne(query);
	}

	async getBlogDetailsByQuery(query,params,pageInfo){
		// const {page,limit,skip} = pageInfo;
		// const data = await this._blogCntlr.find(query, params).skip(skip).limit(limit);
		const data = await this._blogCntlr.find(query, params);
		const total = await blogModel.countDocuments(query);
		return {data,total};
	 }
	updateBlogDetailsById(obj, updatedObj) {
		return this._blogCntlr.findByIdAndUpdate(obj, { $set : updatedObj },{new : true});
	}
	updateBlogByQuery(query, updatedObj, option) {
		return this._blogCntlr.updateMany(query, { $set: updatedObj }, option);
	}
	deleteBlogById(BlogId) {
		return this._blogCntlr.findByIdAndDelete(BlogId);
	}
}
module.exports = new Blog();
