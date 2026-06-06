import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPersons, deletePerson } from "../services/api";

function ListPage() {
    const [persons, setPersons] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    async function load() {
        try {
            const data = await getPersons();
            setPersons(data);
            setError("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getPersons()
            .then((data) => { setPersons(data); setError(""); })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    async function handleDelete(id) {
        if (!window.confirm("Delete this record? This cannot be undone.")) return;
        try {
            await deletePerson(id);
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) return <div className="card"><p>Loading...</p></div>;
    if (error) return <div className="card"><p className="status-error">Error: {error}</p></div>;

    return (
        <div className="card">
            <h2>Saved Records ({persons.length})</h2>
            {persons.length === 0 ? (
                <p>No records yet.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Name</th><th>Phone</th><th>Email</th><th>Shape</th><th>Created</th><th></th>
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
                                    <button onClick={() => navigate(`/records/${p.id}`)} style={{ marginRight: "6px" }}>View</button>
                                    <button onClick={() => handleDelete(p.id)} style={{ background: "#d92d20" }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ListPage;