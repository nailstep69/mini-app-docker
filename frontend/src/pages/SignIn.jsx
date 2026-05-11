import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const login = async () => {
        if (!form.email || !form.password) {
            setError("All fields are required");
            return;
        }

        try {
            const res = await api.post("/login", form);
            localStorage.setItem("username", res.data.message);
            navigate("/home");
        } catch {
            setError("Invalid email or password");
        }
    };

    return (
        <div className="container">
            <h2>Sign In</h2>

            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} />

            {error && <div className="error">{error}</div>}

            <button onClick={login}>Login</button>

            <p style={{ textAlign: "center", cursor: "pointer" }} onClick={() => navigate("/signup")}>
                Create account
            </p>
        </div>
    );
}