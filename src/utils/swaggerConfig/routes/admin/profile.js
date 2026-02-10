
/**
 * @swagger
 * /api/v1/profile/update-profile:
 *   put:
 *     tags: [ADMIN PROFILE]
 *     summary: Update user details API
 *     description: admin can update his profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ADMIN'
 *     responses:
 *       200:
 *         description: Successful response
 * 
 * /api/v1/profile/getProfileDetails:
 *   get:
 *     tags: [ADMIN PROFILE]
 *     summary: user details API
 *     description: user details by userId provided by admin 
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Successful response
 *       401:
 *         description: Unauthorized Request
 * /api/v1/profile/change-password/:
 *   delete:
 *     tags: [ADMIN PROFILE]
 *     summary: change password API
 *     description: user details by userId provided by admin
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Successful response
 * 
 * components:
 *   schemas:
 *     ADMIN:
 *       type: object
 *       properties:
 *         first_name:
 *           type: string
 *           description: first name of the admin
 *           example: Mark
 *         last_name:
 *           type: string
 *           description: last name of the admin
 *           example: Twain
 *         mobile_no:
 *           type: number
 *           example: 9190456787
 *           description:  mobile number of the admin
 */
