
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Home() {
    const leagues = useSelector(state => state.leagues);
    const clubs = useSelector(state => state.clubs);
    const players = useSelector(state => state.players);
    const matches = useSelector(state => state.matches);

    const upcomingMatches = matches
        .filter(match => match.status === "À venir")
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);

    const completedMatches = matches.filter(
        match => match.status === "Terminé"
    );

    const getClubName = id =>
        clubs.find(club => club.id === Number(id))?.name || "Unknown";

    return (
        <main className="container">
            <h1>Dashboard</h1>
            <p>Welcome to FIFA Management</p>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Leagues</h3>
                    <strong>{leagues.length}</strong>
                    <Link to="/leagues">View leagues</Link>
                </div>

                <div className="stat-card">
                    <h3>Clubs</h3>
                    <strong>{clubs.length}</strong>
                    <Link to="/clubs">View clubs</Link>
                </div>

                <div className="stat-card">
                    <h3>Players</h3>
                    <strong>{players.length}</strong>
                    <Link to="/players">View players</Link>
                </div>

                <div className="stat-card">
                    <h3>Upcoming Matches</h3>
                    <strong>{upcomingMatches.length}</strong>
                    <Link to="/matchs">View matches</Link>
                </div>

                <div className="stat-card">
                    <h3>Completed Matches</h3>
                    <strong>{completedMatches.length}</strong>
                </div>
            </div>

            <h2>Upcoming Matches</h2>

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Home Club</th>
                            <th>Away Club</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {upcomingMatches.map(match => (
                            <tr key={match.id}>
                                <td>{getClubName(match.homeClubId)}</td>
                                <td>{getClubName(match.awayClubId)}</td>
                                <td>{match.date}</td>
                                <td>{match.status}</td>
                            </tr>
                        ))}

                        {upcomingMatches.length === 0 && (
                            <tr>
                                <td colSpan="4">No upcoming matches</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}

export default Home;
