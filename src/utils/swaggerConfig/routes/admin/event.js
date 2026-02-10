
/**
 * @swagger
 * /api/v1/admin/addEvent:
 *   post:
 *     tags: [ADMIN EVENT MANAGEMENT]
 *     summary: Add event Api
 *     description: admin can add the Event details
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Event'
 *
 * /api/v1/admin/updateEvent/{eventId}:
 *   put:
 *     tags: [ADMIN EVENT MANAGEMENT]
 *     parameters:
 *       - name: eventId
 *         in: path
 *         required: true
 *         discription: with eventID  we are able to update the particular event Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: Update event API
 *     description: admin can update the Event details
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/Event'
 * 
 * /api/v1/admin/eventDetails/{eventId}:
 *   get:
 *     tags: [ADMIN EVENT MANAGEMENT]
 *     parameters:
 *       - name: eventId
 *         in: path
 *         required: true
 *         discription: with eventID  we will fetch the particular event Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: event details API
 *     description: event details by EventId provided by admin 
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 * 
 * /api/v1/admin/getEventList:
 *  get:
 *     summary: Get the eventList 
 *     description: Get the list of events 
 *     tags: [ADMIN EVENT MANAGEMENT]
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Success
 * /api/v1/admin/deleteEvent/{eventId}:
 *   delete:
 *     tags: [ADMIN EVENT MANAGEMENT]
 *     parameters:
 *       - name: eventId
 *         in: path
 *         required: true
 *         discription: with eventID  we are able to delete the particular event Details
 *         schema:
 *           type: string
 *           minimum: 16
 *           example: 65328dfb97f63913ea617170
 *     summary: delete Event API
 *     description: event details by EventId provided by admin
 *     requestBody:
 *       required: false
 * 
 * components:
 *   schemas:
 *     Event:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           description: Title of the Event
 *           example: fame  & fortune
 *         description:
 *           type: string
 *           example: It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English
 *           description: description of the event taking place 
 *         event_images:
 *           type: array
 *           example: ['https://s3.amazonaws.com/uifaces/faces/twitter/kevinoh/128.jpg', 'https://s3.amazonaws.com/uifaces/faces/twitter/kevinoh/128.jpg']
 *           description:  images that are part of event to show in website
 *         event_date:
 *           type: date
 *           example: 6586779780
 *           description: Mobile number of the user
 *         event_address:
 *           type: string
 *           example: PREPAID
 *           description: ['PREPAID', 'COD'] 
 *         event_time:
 *           type: string
 *           example: ['PENDING', 'CANCELLED','COMPLETED']
 *           description: an order can have three status
 *         host_name:
 *           type: string
 *           example: John Mosley
 *           descriptio: The name of the host, whois hosting the event 
 *         is_published:
 *           type: boolean
 *           example: true
 *           description: Event is published or not
 *         threshold_limit:
 *           type: number
 *           example: 300
 *           description: maximum amaount of user can book the event
 *         currentBookingCount:
 *           type: number
 *           description: Shipping address for the order
 *           example: 253
 */
