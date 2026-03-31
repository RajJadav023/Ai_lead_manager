const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({

    name: String,
    website: String,
    email: String

});

module.exports = mongoose.model("Lead", LeadSchema);