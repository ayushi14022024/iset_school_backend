
/**
 * @swagger
 * /api/v1/user/updateProfile/{userId}:
 *   put:
 *     tags: [USER PROFILE]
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
 *     description: admin can update his profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/websiteUser'
 *     responses:
 *       200:
 *         description: Successful response
 * 
 * /api/v1/profile/user-details:
 *   get:
 *     tags: [USER PROFILE]
 *     summary: user details API
 *     description: user details by userId provided by admin 
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Successful response
 *       401:
 *         description: Unauthorized Request
 * 
 * components:
 *   schemas:
 *   websiteUser:
 *       type: object
 *       properties:
 *         user_name:
 *           type: string
 *           description: User name of the  user
 *           example: Mark
 *         contact_no:
 *           type: number
 *           example: 9190456787
 *           description:  contact number of the user
 *         Address:
 *           type: string
 *           example:
 *             address: " C block , sector 59 ,Chandigarh"
 */
