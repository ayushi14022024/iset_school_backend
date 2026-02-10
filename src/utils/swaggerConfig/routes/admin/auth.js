/**
 * @swagger
 * /api/v1/auth/admin-login:
 *   post:
 *     tags: [ADMIN]
 *     summary: Validates a Admin login
 *     description: Log in Admin  into the Admin Panel
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminAuth'
 *     responses:
 *       201:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Admin Login done successfully
 *                 admin:
 *                   type: object
 *                   $ref: '#/components/schemas/AdminAuth'
 * 
 * 
 * /api/v1/auth/forgot-password:
 *   post:
 *     tags: [ADMIN]
 *     summary: forget password api
 *     description: admin can change its current password Admin Panel
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/forgetPassword'
 *     responses:
 *       201:
 *         description: Otp Sent successfully for password reset please check your mail
 *  
 * 
 * /api/v1/auth/change-password:
 *   post:
 *     tags: [ADMIN]
 *     summary: forget password api
 *     description: if admin forget its password, then he can change the password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminAuth'
 *     responses:
 *       201:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: password change successfully
 *                 admin:
 *                   type: object
 *                   $ref: '#/components/schemas/AdminAuth'
 * 
 * 
 * 
 * components:
 *   schemas:
 *     AdminAuth:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           description: email Id of admin
 *           example: amangupta@yopmail.com
 *         password:
 *           type : string
 *           example: Testing@123
 *           description: password of user
 * 
 *     forgetPassword:
 *       type: object
 *       required:  
 *         - email
 *       properties:
 *         email:
 *           type: string
 *           description: email Id of admin
 *           example: amangupta@yopmail.com
 * 
 *     verifyOtp:
 *       type: object
 *       required:
 *         - email
 *         - otp
 *       properties:
 *         email:
 *           type: string
 *           description: email Id of admin
 *           example: amangupta@yopmail.com
 *         otp:
 *           type: string
 *           example: 1234
 *           description: otp of admin
 */