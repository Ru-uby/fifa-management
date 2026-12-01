
import React from "react";
import { useSelector } from "react-redux";
import Management from "./Management";

function Clubs() {
    const leagues = useSelector(state => state.leagues);

    const leagueOptions = leagues.map(league => ({
        value: league.id,
        label: league.name
    }));

    return (
        <Management
            title="Club"
            stateKey="clubs"
            actionPrefix="CLUB"
            fields={[
                { name: "name", label: "Club Name" },
                { name: "abbreviation", label: "Abbreviation", optional: true },
                { name: "country", label: "Country" },
                { name: "city", label: "City", optional: true },
                { name: "logo", label: "Logo URL", optional: true },
                {
                    name: "leagueId",
                    label: "League",
                    options: leagueOptions
                }
            ]}
        />
    );
}

export default Clubs;
