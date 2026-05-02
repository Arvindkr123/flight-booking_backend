const logger = require("../config/logger-config");
const {AirPlaneRepository} = require("../repositories");

const airplaneRepository= new AirPlaneRepository();

async function createAirplane(data){
    try {
        const airplane = await airplaneRepository.create(data);
        return airplane;
    } catch (error) {
        logger.error('Error in createAirplane method', { error: error.message });
        throw error;
    }
} 

module.exports = {
    createAirplane
}