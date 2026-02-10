const router = require("express").Router();
const eventCntlr = require('../../../controller').adminEvent
const validateToken = require('../../../middleware/adminAuthentication')
const validator = require('../../../validator/custom-middleware/validator')
const multer = require('../../../helpers/multer/multer');

module.exports = () => {
    router.post("/addEvent", validateToken, multer.uploadFile().single('event_images'), eventCntlr.addEvent);
    router.put("/updateEvent/:eventId", validateToken,multer.uploadFile().single('event_images') , eventCntlr.updateEventById);
    router.get("/getEventList", validateToken, eventCntlr.getAllEvents);
    router.get("/eventDetailById/:eventId", validateToken, eventCntlr.getEventsDetailById);
    router.delete("/deleteEventByID/:eventId", validateToken, eventCntlr.deleteEvent);

    return router  
}