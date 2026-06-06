import { APIProvider, Map, useMap } from "@vis.gl/react-google-maps";
import { useState, useEffect, useRef } from "react";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function distanceMeters(a, b) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const h =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
}

function DrawingLayer({ shapeType, clearToken, onGeometry }) {
    const map = useMap();
    const pointsRef = useRef([]);
    const overlayRef = useRef(null);

    function removeOverlay() {
        if (overlayRef.current) {
            overlayRef.current.setMap(null);
            overlayRef.current = null;
        }
    }

    useEffect(() => {
        removeOverlay();
        pointsRef.current = [];
        onGeometry(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [clearToken]);

    useEffect(() => {
        if (!map || !shapeType) return;
        removeOverlay();
        pointsRef.current = [];
        const g = window.google.maps;

        const listener = map.addListener("click", (e) => {
            const p = { lat: e.latLng.lat(), lng: e.latLng.lng() };

            if (shapeType === "Polygon") {
                pointsRef.current.push(p);
                removeOverlay();
                overlayRef.current = new g.Polygon({
                    map,
                    paths: pointsRef.current,
                    fillColor: "#4285F4",
                    fillOpacity: 0.3,
                    strokeColor: "#4285F4",
                    strokeWeight: 2,
                });
                onGeometry({
                    shapeType: "Polygon",
                    geometryJson: JSON.stringify(pointsRef.current),
                });
            } else {
                if (pointsRef.current.length === 0 || pointsRef.current.length === 2) {
                    removeOverlay();
                    pointsRef.current = [p];
                } else {
                    pointsRef.current.push(p);
                    const [a, b] = pointsRef.current;

                    if (shapeType === "Rectangle") {
                        const bounds = {
                            north: Math.max(a.lat, b.lat),
                            south: Math.min(a.lat, b.lat),
                            east: Math.max(a.lng, b.lng),
                            west: Math.min(a.lng, b.lng),
                        };
                        removeOverlay();
                        overlayRef.current = new g.Rectangle({
                            map,
                            bounds,
                            fillColor: "#34A853",
                            fillOpacity: 0.3,
                            strokeColor: "#34A853",
                            strokeWeight: 2,
                        });
                        onGeometry({
                            shapeType: "Rectangle",
                            geometryJson: JSON.stringify(bounds),
                        });
                    } else if (shapeType === "Circle") {
                        const center = a;
                        const radius = distanceMeters(a, b);
                        removeOverlay();
                        overlayRef.current = new g.Circle({
                            map,
                            center,
                            radius,
                            fillColor: "#EA4335",
                            fillOpacity: 0.3,
                            strokeColor: "#EA4335",
                            strokeWeight: 2,
                        });
                        onGeometry({
                            shapeType: "Circle",
                            geometryJson: JSON.stringify({ center, radius }),
                        });
                    }
                }
            }
        });

        return () => listener.remove();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [map, shapeType]);

    return null;
}

function MapDrawing({ onGeometryChange }) {
    const [shapeType, setShapeType] = useState(null);
    const [clearToken, setClearToken] = useState(0);
    const [geometry, setGeometry] = useState(null);

    function handleGeometry(g) {
        setGeometry(g);
        if (onGeometryChange) onGeometryChange(g);
    }

    const tools = ["Polygon", "Rectangle", "Circle"];

    return (
        <div className="card">
            <h2>Draw on the Map</h2>

            <div className="tool-bar">
                {tools.map((t) => (
                    <button
                        key={t}
                        onClick={() => setShapeType(t)}
                        className={shapeType === t ? "active" : ""}
                    >
                        {t}
                    </button>
                ))}
                <button
                    onClick={() => {
                        setShapeType(null);
                        setClearToken((n) => n + 1);
                    }}
                >
                    Clear
                </button>
            </div>

            <p style={{ fontSize: "0.9em", color: "#555" }}>
                {shapeType === "Polygon"
                    ? "Click points on the map to build a polygon."
                    : shapeType === "Rectangle"
                        ? "Click two opposite corners."
                        : shapeType === "Circle"
                            ? "Click the centre, then a point on the edge."
                            : "Pick a shape above, then click on the map."}
            </p>

            <div style={{ height: "500px", width: "100%" }}>
                <APIProvider apiKey={API_KEY}>
                    <Map
                        defaultCenter={{ lat: 8.5241, lng: 76.9366 }}
                        defaultZoom={12}
                        gestureHandling="greedy"
                        clickableIcons={false}
                        disableDefaultUI={false}
                        streetViewControl={false}
                    >
                        <DrawingLayer shapeType={shapeType} clearToken={clearToken} onGeometry={handleGeometry} />
                    </Map>
                </APIProvider>
            </div>

            <div style={{ marginTop: "8px", fontSize: "0.85em" }}>
                <strong>Captured geometry:</strong>
                <pre style={{ background: "#f4f4f4", padding: "8px", overflowX: "auto" }}>
                    {geometry ? JSON.stringify(geometry, null, 2) : "Nothing drawn yet."}
                </pre>
            </div>
        </div>
    );
}

export default MapDrawing;