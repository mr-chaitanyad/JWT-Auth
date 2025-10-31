const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth")
const dashboardController  = require("../controller/dashboardController")

router.get("/dashboard",auth,dashboardController);

module.exports = router;