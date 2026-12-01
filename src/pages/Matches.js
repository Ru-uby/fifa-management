
import React from "react";
import { useSelector } from "react-redux";
import Management from "./Management";

function Matches() {
    const leagues = useSelector(state => state.leagues);
    const clubs = useSelector(state => state.clubs);

    const leagueOptions = leagues.map(league => ({
        value: league.id,
        label: league.name
    }));

    const getClubOptions = form => {
        return clubs
            .filter(club => club.leagueId === Number(form.leagueId))
            .map(club => ({
                value: club.id,
                label: club.name
            }));
    };

    return (
        <Management
            title="Match"
            stateKey="matches"
            actionPrefix="MATCH"
            fields={[
                {
                    name: "leagueId",
                    label: "League",
                    options: leagueOptions
                },
                {
                    name: "homeClubId",
                    label: "Home Club",
                    options: getClubOptions
                },
                {
                    name: "awayClubId",
                    label: "Away Club",
                    options: getClubOptions
                },
                { name: "date", label: "Date", type: "date" },
                {
                    name: "homeScore",
                    label: "Home Score",
                    type: "number",
                    optional: true
                },
                {
                    name: "awayScore",
                    label: "Away Score",
                    type: "number",
                    optional: true
                },
                {
                    name: "status",
                    label: "Status",
                    options: [
                        { value: "À venir", label: "À venir" },
                        { value: "Terminé", label: "Terminé" }
                    ]
                },
                {
                    name: "scorers",
                    label: "Goal Scorers",
                    optional: true
                },
                {
                    name: "duration",
                    label: "Duration (minutes)",
                    type: "number",
                    optional: true
                }
            ]}
        />
    );
}

export default Matches;
