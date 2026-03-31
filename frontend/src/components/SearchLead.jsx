import { useState } from "react";

function SearchLead({ refresh }) {

    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(false);

    const searchLeads = async () => {

        if (!keyword) return;

        setLoading(true);

        try {
            // add your production url here
            const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
            await fetch(`${apiUrl}/leads/search`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    keyword
                })
            });

            setKeyword("");
            refresh();
        } catch (error) {
            console.error("Error searching leads:", error);
        } finally {
            setLoading(false);
        }

    }

    return (

        <div className="add-lead-card">

            <h2>Search Businesses</h2>

            <div className="add-lead-form">
                <input
                    placeholder="Search any business"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    disabled={loading}
                />

                <button onClick={searchLeads} disabled={loading}>
                    {loading ? "Fetching info..." : "Find Leads"}
                </button>
            </div>

        </div>

    )

}

export default SearchLead;