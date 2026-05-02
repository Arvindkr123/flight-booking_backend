const { StatusCodes } = require("http-status-codes");
const { AirplaneService } = require("../services");
const { ErrorResponse, SuccessResponse } = require("../utils/common");

async function createAirplane(req, res) {
    try {
        const airplane = await AirplaneService.createAirplane(
            {
                modelNumber: req.body.modelNumber,
                capacity: req.body.capacity
            }
        );
        SuccessResponse.data = airplane;
        SuccessResponse.message = "Successfully created a airplane";
        return res.status(StatusCodes.CREATED).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.message = "Error creating airplane";
        ErrorResponse.error={
            explanation: "Error creating airplane in the database",
            reason: error.message,
            solution: "Please check the request body and try again"
        }
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

module.exports={
    createAirplane
}