
import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function Details({ type }) {
    const { id } = useParams();

    const leagues = useSelector(state => state.leagues);
    const clubs = useSelector(state => state.clubs);
    const players = useSelector(state => state.players);
    const matches = useSelector(state => state.matches);

    const data = {
        leagues,
        clubs,
        players,
        matchs: matches
    };

    const item = data[type]?.find(
        element => element.id === Number(id)
    );

    if (!item) {
        return (
            <main className="container">
                <h1>Element not found</h1>
                <Link to="/">Back Home</Link>
            </main>
        );
    }

    const getLeague = leagueId =>
        leagues.find(league => league.id === Number(leagueId))?.name || "-";

    const getClub = clubId =>
        clubs.find(club => club.id === Number(clubId))?.name || "-";

    return (
        <main className="container">
            <div className="details-card">
                <h1>{item.name || item.title || "Match Details"}</h1>

                {type === "leagues" && (
                    <>
                        <p><strong>Country:</strong> {item.country}</p>
                        <p><strong>Season:</strong> {item.season}</p>
                        <p><strong>Clubs:</strong> {clubs.filter(club => club.leagueId === item.id).length}</p>
                        <p><strong>Matches:</strong> {matches.filter(match => match.leagueId === item.id).length}</p>
                    </>
                )}

                {type === "clubs" && (
                    <>
                        <p><strong>Country:</strong> {item.country}</p>
                        <p><strong>League:</strong> {getLeague(item.leagueId)}</p>
                        <p><strong>Players:</strong> {players.filter(player => player.clubId === item.id).length}</p>
                        <p><strong>Matches:</strong> {matches.filter(match => match.homeClubId === item.id || match.awayClubId === item.id).length}</p>
                    </>
                )}

                {type === "players" && (
                    <>
                        <p><strong>Position:</strong> {item.position}</p>
                        <p><strong>Age:</strong> {item.age}</p>
                        <p><strong>Club:</strong> {getClub(item.clubId)}</p>
                    </>
                )}

                {type === "matchs" && (
                    <>
                        <p><strong>League:</strong> {getLeague(item.leagueId)}</p>
                        <p><strong>Home Club:</strong> {getClub(item.homeClubId)}</p>
                        <p><strong>Away Club:</strong> {getClub(item.awayClubId)}</p>
                        <p><strong>Date:</strong> {item.date}</p>
                        <p><strong>Status:</strong> {item.status}</p>
                        <p>
                            <strong>Score:</strong>{" "}
                            {item.status === "Terminé"
                                ? `${item.homeScore} - ${item.awayScore}`
                                : "Not played yet"}
                        </p>
                    </>
                )}

                <Link to={`/${type}`}>
                    <button>Back to {type}</button>
                </Link>
            </div>
        </main>
    );
}

export default Details;
