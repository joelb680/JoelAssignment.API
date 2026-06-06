import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <h1>Person Registration & Map Drawing</h1>
                <nav style={{ marginBottom: "20px" }}>
                    <Link to="/" className="nav-link">Register</Link>
                    <Link to="/records" className="nav-link">View Records</Link>
                </nav>
                <Routes>
                    <Route path="/" element={<RegisterPage />} />
                    <Route path="/records" element={<ListPage />} />
                    <Route path="/records/:id" element={<DetailPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;