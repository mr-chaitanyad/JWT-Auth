
// controller/dashboardController.js
const dashboardController = async (req, res) => {
    res.status(200).json({
      message: "This is the dashboard page",
      user: req.user, // optional: shows user info from token
    });
  };
  
  module.exports = dashboardController
  