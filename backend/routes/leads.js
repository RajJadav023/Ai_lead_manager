const express = require("express");
const router = express.Router();

const leadController = require("../controllers/leadController");

// get all leads
router.get("/", leadController.getLeads);

// search leads automation
router.post("/search", leadController.searchLeads);

module.exports = router;