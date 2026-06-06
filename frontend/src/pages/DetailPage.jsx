import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { APIProvider, Map, useMap } from "@vis.gl/react-google-maps";
import { getPerson } from "../services/api";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function SavedShape({ drawing }) {
    const map = useMap();
    useEffect(() => {
        if (!map || !drawing) return;
        const g = window.google.maps;
        let overlay, center;
        const geo = JSON.parse(drawing.geometryJson);

        if (drawing.shapeType === "Polygon") {
            overlay = new g.Polygon({ map, paths: geo, fillColor: "#4285F4", fillOpacity: 0.3, strokeColor: "#4285F4", strokeWeight: 2 });
            center = geo[0];
        } else if (drawing.shapeType === "Rectangle") {
            overlay = new g.Rectangle({ map, bounds: geo, fillColor: "#34A853", fillOpacity: 0.3, strokeColor: "#34A853", strokeWeight: 2 });
            center = { lat: (geo.north + geo.south) / 2, lng: (geo.east + geo.west) / 2 };
        } else if (drawing.shapeType === "Circle") {
            overlay = new g.Circle({ map, center: geo.center, radius: geo.radius, fillColor: "#EA4335", fillOpacity: 0.3, strokeColor: "#EA4335", strokeWeight: 2 });
            center = geo.center;
        }
        if (center) map.setCenter(center);
        return () => { if (overlay) overlay.setMap(null); };
    }, [map, drawing]);
    return null;
}

function DetailPage() {
    const { id } = useParams();
    const [person, setPerson] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        getPerson(id).then(setPerson).catch((e) => setError(e.message));
    }, [id]);

    if (error) return <div className="card"><p className="status-error">Error: {error}</p></div>;
    if (!person) return <div className="card"><p>Loading...</p></div>;

    return (
        <div className="card">
            <Link to="/records" className="back-link">← Back to records</Link>
            <h2>{person.name}</h2>
            <p>Phone: {person.phoneNumber}</p>
            <p>Email: {person.email}</p>
            <p>Shape: {person.drawing ? person.drawing.shapeType : "None"}</p>
            <p>Created: {new Date(person.createdAt).toLocaleString()}</p>

            {person.drawing && (
                <div style={{ height: "400px", width: "100%", marginTop: "12px" }}>
                    <APIProvider apiKey={API_KEY}>
                        <Map defaultCenter={{ lat: 8.5241, lng: 76.9366 }} defaultZoom={13} gestureHandling="greedy" streetViewControl={false}>
                            <SavedShape drawing={person.drawing} />
                        </Map>
                    </APIProvider>
                </div>
            )}
        </div>
    );
}

export default DetailPage;