
/**
 * @swagger
 * /api/v1/admin/update-user/{userId}:
 *   put:
 *     tags: [ADMIN USER MANAGEMENT]
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         discription: with userId  we are able to update the particular user Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: Update user details API
 *     description: admin can update the user details
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/USER'
 * 
 * /api/v1/admin/getUserDetailsByID/{userId}:
 *   get:
 *     tags: [ADMIN USER MANAGEMENT]
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         discription: with userId  we will fetch the particular user Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: user details API
 *     description: user details by userId provided by admin 
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Successful response
 * 
 * /api/v1/admin/getAllusers:
 *  get:
 *     tags: [ADMIN USER MANAGEMENT]
 *     summary: Get the userList 
 *     description: Get the list of user 
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Successful response
 * /api/v1/admin/deleteUser/{userId}:
 *   delete:
 *     tags: [ADMIN USER MANAGEMENT]
 *     parameters:
 *       - name: user
 *         in: path
 *         required: true
 *         discription: with userId  we are able to delete the particular userId Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: delete user API
 *     description: user details by userId provided by admin
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Successful response
 * 
 * 
 * components:
 *   schemas:
 *     USER:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Title of the user
 *           example: mountains.jpg
 *         description:
 *           type: string
 *           description: description of the user
 *           example: mountains and valleys
 *         image:
 *           type: file
 *           example: It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English
 *           description: description of the user taking place 
 */
