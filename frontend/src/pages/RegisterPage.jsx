import { useState } from "react";
import { Link } from "react-router-dom";
import RegistrationForm from "../components/RegistrationForm";
import MapDrawing from "../components/MapDrawing";

function RegisterPage() {
    const [geometry, setGeometry] = useState(null);

    return (
        <div>
            <RegistrationForm geometry={geometry} onSaved={() => { }} />
            <MapDrawing onGeometryChange={setGeometry} />
            <div style={{ marginTop: "16px" }}>
                <Link to="/records" className="nav-link">View Records</Link>
            </div>
        </div>
    );
}

export default RegisterPage;