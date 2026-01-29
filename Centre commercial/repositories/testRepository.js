const Test = require("../models/test");

class TestRepository {
    async findAll() {
        return await Test.find();
    }
}

module.exports = new TestRepository();
