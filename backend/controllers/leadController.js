const Lead = require("../models/Lead");

// Get all leads (for table display)
exports.getLeads = async (req, res) => {

    try {

        const leads = await Lead.find().sort({ _id: -1 });

        res.json(leads);

    } catch (error) {

        res.status(500).json({ message: "Error fetching leads" });

    }

};


// Search leads using n8n automation
exports.searchLeads = async (req, res) => {

    try {

        const { keyword } = req.body;

        if (!keyword) {
            return res.status(400).json({ message: "Keyword is required" });
        }

        // Call n8n webhook
        // add your production url here
        const response = await fetch(
            process.env.N8N_WEBHOOK_URL || "https://raj1803.app.n8n.cloud/webhook/search-leads",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    keyword
                })
            }
        );

        const leads = await response.json();

        // Save leads in MongoDB
        for (let lead of leads) {

            await Lead.create({
                name: lead.name,
                website: lead.website,
                email: lead.email
            });

        }

        res.json(leads);

    } catch (error) {

        console.log(error);

        res.status(500).json({ message: "Error searching leads" });

    }

};