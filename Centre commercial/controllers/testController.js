const testService = require("../services/testService");

class TestController {
    async getTests(req, res) {
        try {
            const tests = await testService.getAllTests();
            res.json(tests);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
}

module.exports = new TestController();
