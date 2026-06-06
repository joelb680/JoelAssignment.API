import { useState, useEffect } from "react";
import { getPersons, getPerson } from "../services/api";

function PersonList({ refreshKey }) {
    const [persons, setPersons] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);  // the person whose geometry we're viewing

    useEffect(() => {
        let active = true;

        async function load() {
            try {
                const data = await getPersons();
                if (active) {
                    setPersons(data);
                    setError("");
                }
            } catch (err) {
                if (active) setError(err.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        load();
        return () => {
            active = false;
        };
    }, [refreshKey]);

    // Fetch the single record by id (uses GET /api/persons/{id}).
    async function handleView(id) {
        try {
            const person = await getPerson(id);
            setSelected(person);
        } catch (err) {
            setError(err.message);
        }
    }

    // Pretty-print the geometry for display.
    function formatGeometry(drawing) {
        if (!drawing || !drawing.geometryJson) return "No geometry.";
        try {
            return JSON.stringify(JSON.parse(drawing.geometryJson), null, 2);
        } catch {
            return drawing.geometryJson;
        }
    }

    if (loading) return <div className="card"><p>Loading saved records...</p></div>;
    if (error) return <div className="card"><p className="status-error">Error loading records: {error}</p></div>;

    return (
        <div className="card">
            <h2>Saved Records ({persons.length})</h2>

            {persons.length === 0 ? (
                <p>No records yet. Submit the form above to add one.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Shape</th>
                            <th>Created</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {persons.map((p) => (
                            <tr key={p.id}>
                                <td>{p.name}</td>
                                <td>{p.phoneNumber}</td>
                                <td>{p.email}</td>
                                <td>{p.drawing ? p.drawing.shapeType : "—"}</td>
                                <td>{new Date(p.createdAt).toLocaleString()}</td>
                                <td>
                                    {p.drawing && (
                                        <button onClick={() => handleView(p.id)}>View</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {selected && (
                <div style={{ marginTop: "16px" }}>
                    <h3 style={{ marginBottom: "4px" }}>
                        Geometry for {selected.name} ({selected.drawing?.shapeType})
                    </h3>
                    <pre>{formatGeometry(selected.drawing)}</pre>
                    <button onClick={() => setSelected(null)}>Close</button>
                </div>
            )}
        </div>
    );
}

export default PersonList;