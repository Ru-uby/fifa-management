
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const users = useSelector(state => state.auth.users);

    const [form, setForm] = useState({
        nom: "",
        prenom: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            setError("Les mots de passe ne correspondent pas");
            return;
        }

        if (users.some(user => user.username === form.username)) {
            setError("Ce username existe déjà");
            return;
        }

        const newUser = {
            id: Date.now(),
            nom: form.nom,
            prenom: form.prenom,
            username: form.username,
            email: form.email,
            password: form.password
        };

        dispatch({ type: "REGISTER", payload: newUser });
        navigate("/login");
    };

    return (
        <div className="auth-container">
            <form className="form-card" onSubmit={handleSubmit}>
                <h1>Create Account</h1>

                {error && <p className="error">{error}</p>}

                <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
                <input name="prenom" placeholder="Prénom" value={form.prenom} onChange={handleChange} required />
                <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
                <input name="confirmPassword" type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange} required />

                <button type="submit">Register</button>
                <p>Already registered? <Link to="/login">Login</Link></p>
            </form>
        </div>
    );
}

export default Register;
