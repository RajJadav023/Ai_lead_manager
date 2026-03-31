import { useEffect, useState } from "react";
import LeadTable from "../components/LeadTable";
import SearchLead from "../components/SearchLead";

function Leads() {

    const [leads, setLeads] = useState([]);

    const fetchLeads = async () => {
        const res = await fetch("http://localhost:5000/api/leads");
        const data = await res.json();
        setLeads(data);
    }

    useEffect(() => {
        fetchLeads();
    }, [])

    return (

        <div>

            <SearchLead refresh={fetchLeads} />

            <h2>Leads List</h2>

            <LeadTable leads={leads} />

        </div>

    )

}

export default Leads