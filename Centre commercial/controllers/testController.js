const testService = require("../services/testService");

class TestController {
    async getTests(req, res) {
        try {
            const tests = await testService.getAllTests();
            console.log(tests);
            
            res.json(tests);
        } catch (err) {
            console.log(err);
            
            res.status(500).json({ message: err.message });
        }
    }
}

module.exports = new TestController();
