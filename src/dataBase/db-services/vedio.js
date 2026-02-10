'use strict';
const videoModel = require('../models/video');
let instance;
/*********************************************
 * METHODS FOR HANDLING VEDIO MODEL QUERIES
 *********************************************/
class Video {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._videoController = videoModel;
	}
	createVideo(videoObj) {
		let model = new this._videoController(videoObj);
		return model.save(videoObj);
	}

	async findOne(query) {
		return await this._videoController.findOne(query);
	}
	getVideoDetailsById(query, projection) {
		if (projection) {
			return this._videoController.findOne(query, projection);
		}
		return this._videoController.findOne(query);
	}
	
	async getVideoDetailsByQuery(query,params,pageInfo){
		const {page,limit,skip} = pageInfo;
		const data = await this._videoController.find(query, params).skip(skip).limit(limit);
		const total = await videoModel.countDocuments(query);
		return {data,total};
	 }

	updateVideoDetailsById(query, updatedObj) {
		return this._videoController.findByIdAndUpdate(query, { $set : updatedObj });
	}
	updateVideoByQuery(query, updatedObj, option) {
		return this._videoController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteVideoById(vedioId) {
		return this._videoController.delete(vedioId);
	}
}
module.exports = new Video();
