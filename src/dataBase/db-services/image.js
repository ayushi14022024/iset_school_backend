'use strict';
const imageModel = require('../models/image');
let instance;
/*********************************************
 * METHODS FOR HANDLING Image MODEL QUERIES
 *********************************************/
class Image {
	constructor() {
		if(instance) {                              
			return instance;
		}
		this.instance = this;
		this._ImageController = imageModel;
	}

	async findOne(query) {
		return await this._ImageController.findOne(query);
	}

	async createImage(ImageObj) {
		let model = new this._ImageController(ImageObj);
		return model.save(ImageObj);
	}

	async getImageDetailsById(query, projection) {
		if (projection) {
			return await this._ImageController.findOne(query, projection);
		}
		return this._ImageController.findOne(query);
	}

	async getImageDetailsByQuery(query,params,pageInfo){
	   const { page,limit,skip} = pageInfo;
	   const data = await this._ImageController.find(query, params).skip(skip).limit(limit);
	   const total = await imageModel.countDocuments(query);
	   return {data,total};
	}

	async updateImageDetailsById(query, updatedObj) {
		return  await this._ImageController.findByIdAndUpdate(query, { $set : updatedObj },{new : true});
	}

	async updateImageByQuery(query, updatedObj, option) {
		return  await this._ImageController.updateMany(query, { $set: updatedObj }, option);
	}
	
	async deleteImageById(query) {
		return await this._ImageController.delete(query);
	}
}
module.exports = new Image();
