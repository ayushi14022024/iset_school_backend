const router = require("express").Router();
const newsLetterCntlr = require('../../../controller').subscriberController
const validateToken = require('../../../middleware/adminAuthentication');

module.exports = () => {
    router.get("/newsletter/subscriber-list", validateToken, newsLetterCntlr.getSubscribersList);
    router.delete("/delete-subscriber/:id", validateToken, newsLetterCntlr.deleteSubscriber);

    return router
}