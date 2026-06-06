import { useState } from "react";
import { createPerson } from "../services/api";

function RegistrationForm({ geometry, onSaved }) { 
    const [form, setForm] = useState({
        name: "",
        phoneNumber: "",
        email: "",
    });

    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function validate() {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Full name is required.";
        if (!form.phoneNumber.trim()) {
            newErrors.phoneNumber = "Phone number is required.";
        } else if (!/^\d{10}$/.test(form.phoneNumber)) {
            newErrors.phoneNumber = "Phone number must be exactly 10 digits.";
        }
        if (!form.email.trim()) {
            newErrors.email = "Email address is required.";
        } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
            newErrors.email = "Please enter a valid email address.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    async function handleSubmit() {
        setStatus("");
        if (!validate()) return;

        const payload = {
            name: form.name,
            phoneNumber: form.phoneNumber,
            email: form.email,
            drawing: geometry
                ? { shapeType: geometry.shapeType, geometryJson: geometry.geometryJson }
                : null,
        };

        

        try {
            const saved = await createPerson(payload);
            setStatus(`Saved successfully! ID: ${saved.id}`);
            setForm({ name: "", phoneNumber: "", email: "" });
            if (onSaved) onSaved();
        } catch (err) {
            setStatus(`Error: ${err.message}`);
        }
    }

    return (
        <div className="card">
            <h2>Register a Person</h2>

            <div className="field">
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Jane Doe" />
                {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div className="field">
                <label>Phone Number</label>
                <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="9876543210" />
                {errors.phoneNumber && <span className="error">{errors.phoneNumber}</span>}
            </div>

            <div className="field">
                <label>Email Address</label>
                <input name="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" />
                {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <p className="drawing-hint">
                {geometry ? `Drawing ready: ${geometry.shapeType}` : "No drawing yet (optional)."}
            </p>

            <button onClick={handleSubmit}>Submit</button>

            {status && (
                <p className={status.startsWith("Error") ? "status-error" : "status-success"}>
                    {status}
                </p>
            )}
        </div>
    );
}

export default RegistrationForm;