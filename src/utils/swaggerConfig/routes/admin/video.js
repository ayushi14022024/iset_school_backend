
/**
 * @swagger
 * /api/v1/admin/addVideos:
 *   post:
 *     tags: [ADMIN VIDEO MANAGEMENT]
 *     summary: Add Video Api
 *     description: admin can add the Image details
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Video'
 *
 * /api/v1/admin/updateVideo/{videoId}:
 *   put:
 *     tags: [ADMIN VIDEO MANAGEMENT]
 *     parameters:
 *       - name: videoId
 *         in: path
 *         required: true
 *         discription: with videoID  we are able to update the particular video Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: Update video details API
 *     description: admin can update the video details
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/Video'
 * 
 * /api/v1/admin/getVideoDetailsById/{videoId}:
 *   get:
 *     tags: [ADMIN VIDEO MANAGEMENT]
 *     parameters:
 *       - name: imageId
 *         in: path
 *         required: true
 *         discription: with videoId  we will fetch the particular video Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: event details API
 *     description: event details by VideoId provided by admin 
 *     requestBody:
 *       required: false
 * 
 * /api/v1/admin/getAllVideos:
 *  get:
 *     tags: [ADMIN VIDEO MANAGEMENT]
 *     summary: Get the imageList 
 *     description: Get the list of videos
 *     requestBody:
 *       required: false
 * 
 * /api/v1/admin/deleteVideo/{videoId}:
 *   delete:
 *     tags: [ADMIN VIDEO MANAGEMENT]
 *     parameters:
 *       - name: videoId
 *         in: path
 *         required: true
 *         discription: with videoId  we are able to delete the particular image Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: delete Image API
 *     description: event details by videoId provided by admin
 *     requestBody:
 *       required: false
 * 
 * components:
 *   schemas:
 *     Video:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: name of the video
 *           example: motivation.mp4
 *         description:
 *           type: string
 *           example: It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English
 *           description: description of the video uploading 
 *         video:
 *           type: file
 *           example: ['https://s3.amazonaws.com/uifaces/faces/twitter/kevinoh/128.jpg', 'https://s3.amazonaws.com/uifaces/faces/twitter/kevinoh/128.jpg']
 *           description:  images that are part of event to show in website
 *         isPaid:
 *           type: boolean
 *           example: true
 *           description:  video is paid or not
 *         is_publish:
 *           type: boolean
 *           example: true
 *           description: video is published or not in the website for the booking
 *         category:
 *           type: string
 *           example: Motivation
 *           descriptio: category  of the video, for now it is individual
 *         uploader:
 *           type: string
 *           example:  admin
 *           description: uploader of the video
 *         price:
 *           type: number
 *           example: 456$
 *           description: price of the video
 *         thumbnail:
 *           type: string
 *           description: thubnail of the video to show in website
 *           example: https://s3.amazonaws.com/uifaces/faces/twitter/kevinoh/128.jpg
 */
