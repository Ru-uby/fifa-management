
import React from "react";
import Management from "./Management";

function Leagues() {
    return (
        <Management
            title="League"
            stateKey="leagues"
            actionPrefix="LEAGUE"
            fields={[
                { name: "name", label: "League Name" },
                { name: "country", label: "Country" },
                { name: "season", label: "Season" }
            ]}
        />
    );
}

export default Leagues;
