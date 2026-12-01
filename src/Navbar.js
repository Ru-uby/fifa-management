
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector(state => state.auth.user);

    const logout = () => {
        dispatch({ type: "LOGOUT" });
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link className="brand" to="/">
                FIFA Management
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/leagues">Leagues</Link>
                <Link to="/clubs">Clubs</Link>
                <Link to="/players">Players</Link>
                <Link to="/matchs">Matches</Link>
            </div>

            <div className="nav-user">
                <span>{user?.username}</span>
                <button onClick={logout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;
