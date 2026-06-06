const API_BASE = "https://localhost:7255/api";

export async function createPerson(personData) {
    const response = await fetch(`${API_BASE}/persons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(personData),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to save person.");
    }

    return response.json();
}

export async function getPersons() {
    const response = await fetch(`${API_BASE}/persons`);
    if (!response.ok) throw new Error("Failed to load persons.");
    return response.json();
}

export async function getPerson(id) {
    const response = await fetch(`${API_BASE}/persons/${id}`);
    if (!response.ok) throw new Error("Failed to load person.");
    return response.json();
}
export async function deletePerson(id) {
    const response = await fetch(`${API_BASE}/persons/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Failed to delete person.");
}