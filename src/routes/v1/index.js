const express =require('express');
const airplaneRoutes = require('./airplane.routes');
const { AirplaneMiddlewares } = require('../../middlewares');
const router = express.Router()

router.use("/airplanes", AirplaneMiddlewares.validateAirplane, airplaneRoutes )

module.exports = router;