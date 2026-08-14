import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./pages.css";

import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login, loading } = useAuth();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        const result = await login(form);

        if (result.success) {
            navigate("/dashboard");
        } else {
            setError(result.message);
        }

    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <h1>HireSense</h1>

                <h2>Login</h2>

                <form onSubmit={handleSubmit}>

                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    {error && (
                        <p className="error">
                            {error}
                        </p>
                    )}

                    <button
                        className="btn"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="auth-link">

                    Don't have an account?
  
                    <Link to="/register">
                        Register
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;