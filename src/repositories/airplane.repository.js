const { Airplane } = require("../models");
const CrudRepository = require("./crud.repository");

class AirPlaneRepository extends CrudRepository {
    constructor() {
        super(Airplane);
    }
}

module.exports = AirPlaneRepository;