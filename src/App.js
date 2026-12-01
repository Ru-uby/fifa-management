
import React, { useEffect } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import {
    useSelector,
    useDispatch
} from "react-redux";

import { fetchLeagues } from "./redux/actions/leagueActions";

import Navbar from "./Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Leagues from "./pages/Leagues";
import Clubs from "./pages/Clubs";
import Players from "./pages/Players";
import Matches from "./pages/Matches";
import Details from "./pages/Details";


function ProtectedRoute({ children }) {

    const isLoggedIn = useSelector(
        state => state.auth.isAuthenticated
    );

    return isLoggedIn
        ? children
        : <Navigate to="/login" />;
}


function App() {

    const dispatch = useDispatch();

    const isLoggedIn = useSelector(
        state => state.auth.isAuthenticated
    );

    useEffect(() => {
        dispatch(fetchLeagues());
    }, [dispatch]);


    return (
        <BrowserRouter>

            {isLoggedIn && <Navbar />}

            <Routes>

                {/* Login */}
                <Route
                    path="/login"
                    element={
                        isLoggedIn
                            ? <Navigate to="/" />
                            : <Login />
                    }
                />

                {/* Register */}
                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Home */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    }
                />

                {/* About */}
                <Route
                    path="/about"
                    element={
                        <ProtectedRoute>
                            <About />
                        </ProtectedRoute>
                    }
                />

                {/* Leagues */}
                <Route
                    path="/leagues"
                    element={
                        <ProtectedRoute>
                            <Leagues />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/leagues/:id"
                    element={
                        <ProtectedRoute>
                            <Details type="leagues" />
                        </ProtectedRoute>
                    }
                />

                {/* Clubs */}
                <Route
                    path="/clubs"
                    element={
                        <ProtectedRoute>
                            <Clubs />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/clubs/:id"
                    element={
                        <ProtectedRoute>
                            <Details type="clubs" />
                        </ProtectedRoute>
                    }
                />

                {/* Players */}
                <Route
                    path="/players"
                    element={
                        <ProtectedRoute>
                            <Players />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/players/:id"
                    element={
                        <ProtectedRoute>
                            <Details type="players" />
                        </ProtectedRoute>
                    }
                />

                {/* Matches */}
                <Route
                    path="/matchs"
                    element={
                        <ProtectedRoute>
                            <Matches />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/matchs/:id"
                    element={
                        <ProtectedRoute>
                            <Details type="matchs" />
                        </ProtectedRoute>
                    }
                />

                {/* Unknown pages */}
                <Route
                    path="*"
                    element={<Navigate to="/" />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
