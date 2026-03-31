function LeadTable({ leads }) {

    return (

        <div className="table-container">
            <table className="lead-table">

                <thead>

                    <tr>
                        <th>Name</th>
                        <th>Website</th>
                        <th>Email</th>
                    </tr>

                </thead>

                <tbody>

                    {leads.map((lead) => (

                        <tr key={lead._id}>

                            <td>{lead.name}</td>
                            <td>{lead.website}</td>
                            <td>{lead.email}</td>

                        </tr>

                    ))}

                </tbody>

            </table>
        </div>

    )

}

export default LeadTable