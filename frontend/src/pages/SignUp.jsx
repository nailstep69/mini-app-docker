import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const register = async () => {
        if (!form.username || !form.email || !form.password || !form.confirmPassword) {
            setError("All fields are required");
            return;
        }

        if (form.password.length < 4) {
            setError("Password must be at least 4 characters");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            await api.post("/register", {
                username: form.username,
                email: form.email,
                password: form.password
            });

            navigate("/");
        } catch {
            setError("Registration failed");
        }
    };

    return (
        <div className="container">
            <h2>Sign Up</h2>

            <input name="username" placeholder="Username" onChange={handleChange} />
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} />
            <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />

            {error && <div className="error">{error}</div>}

            <button onClick={register}>Create account</button>
        </div>
    );
}