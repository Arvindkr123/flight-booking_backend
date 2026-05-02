const { StatusCodes } = require("http-status-codes");
const { ErrorResponse } = require("../utils/common");

function validateAirplane(req, res, next) {
    const { modelNumber } = req.body;
    ErrorResponse.message = "Model number is required";
    ErrorResponse.error = {
        explanation: "Model number is required to create an airplane",
        reason: "Model number is missing in the request body",
        solution: "Please provide a valid model number in the request body"
    }
    if (!modelNumber) {
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
    next();
}

module.exports = {
    validateAirplane
};