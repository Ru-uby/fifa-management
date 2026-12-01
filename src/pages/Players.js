
import React from "react";
import { useSelector } from "react-redux";
import Management from "./Management";

function Players() {
    const clubs = useSelector(state => state.clubs);

    const clubOptions = clubs.map(club => ({
        value: club.id,
        label: club.name
    }));

    return (
        <Management
            title="Player"
            stateKey="players"
            actionPrefix="PLAYER"
            fields={[
                { name: "name", label: "Player Name" },
                { name: "originCountry", label: "Origin Country", optional: true },
                { name: "position", label: "Position" },
                { name: "number", label: "Number", type: "number", optional: true },
                { name: "age", label: "Age", type: "number" },
                { name: "photo", label: "Photo URL", optional: true },
                {
                    name: "clubId",
                    label: "Club",
                    options: clubOptions
                }
            ]}
        />
    );
}

export default Players;
