
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const users = useSelector(state => state.auth.users);

    const handleLogin = (e) => {
        e.preventDefault();

        const foundUser = users.find(
            user =>
                user.username === username &&
                user.password === password
        );

        if (foundUser) {
            dispatch({
                type: "LOGIN",
                payload: { username, password }
            });
            navigate("/");
        } else {
            setError("login ou mot de passe n’est pas valide");
        }
    };

    return (
        <div className="auth-container">
            <form className="form-card" onSubmit={handleLogin}>
                <h1>FIFA Management</h1>
                <h2>Login</h2>

                {error && <p className="error">{error}</p>}

                <input
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

                <p>Don't have an account? <Link to="/register">Register</Link></p>
                <small>Demo: admin / 1234</small>
            </form>
        </div>
    );
}

export default Login;
