const { AirplaneContrller } = require("../../controllers");

const router = require("express").Router();

router.post("/", AirplaneContrller.createAirplane)

module.exports = router;