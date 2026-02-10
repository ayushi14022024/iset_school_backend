
/**
 * @swagger
 * /api/v1/admin/addImage:
 *   post:
 *     tags: [ADMIN IMAGE MANAGEMENT]
 *     summary: Add Image Api
 *     description: admin can add the Image details
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/Image'
 *
 * /api/v1/admin/updateImage/{imageId}:
 *   put:
 *     tags: [ADMIN IMAGE MANAGEMENT]
 *     parameters:
 *       - name: imageId
 *         in: path
 *         required: true
 *         discription: with imageId  we are able to update the particular image Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: Update image details API
 *     description: admin can update the image details
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/Image'
 * 
 * /api/v1/admin/getImageDetailsById/{imageId}:
 *   get:
 *     tags: [ADMIN IMAGE MANAGEMENT]
 *     parameters:
 *       - name: imageId
 *         in: path
 *         required: true
 *         discription: with imageId  we will fetch the particular image Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: image details API
 *     description: image details by imageId provided by admin 
 *     requestBody:
 *       required: false
 * 
 * /api/v1/admin/getAllImages:
 *  get:
 *     tags: [ADMIN IMAGE MANAGEMENT]
 *     summary: Get the imageList 
 *     description: Get the list of images 
 *     requestBody:
 *       required: false
 * 
 * /api/v1/admin/deleteImage/{imageId}:
 *   delete:
 *     tags: [ADMIN IMAGE MANAGEMENT]
 *     parameters:
 *       - name: imageId
 *         in: path
 *         required: true
 *         discription: with imageId  we are able to delete the particular image Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: delete Image API
 *     description: event details by imageId provided by admin
 *     requestBody:
 *       required: false
 * 
 * components:
 *   schemas:
 *     Image:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Title of the image
 *           example: mountains.jpg
 *         description:
 *           type: string
 *           description: description of the image
 *           example: mountains and valleys
 *         event_photo:
 *           type: array
 *           items:
 *             type: file
 *           example:  ['https://s3.amazonaws.com/uifaces/faces/twitter/kevinoh/128.jpg'] 
 *         isPaid:
 *           type: boolean
 *           example: false
 *           description: image is paid or not
 *         price:
 *           type: number
 *           example: 15$
 *           description: price of the image
 *         is_published:
 *           type: boolean
 *           example: true
 *           description: image is published or not in the website
 */
