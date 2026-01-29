const testRepository = require("../repositories/testRepository");

class TestService {
    async getAllTests() {
        return await testRepository.findAll();
    }
}

module.exports = new TestService();
