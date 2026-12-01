
const API_URL = "https://worldcup26.ir/get/soccer/leagues";

export const fetchLeagues = () => {
    return async (dispatch) => {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch leagues");
            }

            const result = await response.json();

            let leagues = result;

            if (!Array.isArray(leagues)) {
                leagues =
                    result.leagues ||
                    result.data ||
                    result.results ||
                    result.items;
            }

            if (!Array.isArray(leagues)) {
                throw new Error("Invalid API response");
            }

            const formattedLeagues = leagues.map((league, index) => {

                let season = league.season || league.year || "2026";

                // If season is an object, get its text value
                if (typeof season === "object" && season !== null) {
                    season =
                        season.display_name ||
                        season.year ||
                        "2026";
                }

                return {
                    id: Number(league.id || league._id) || index + 1,

                    name:
                        league.name ||
                        league.league_name ||
                        league.league?.name ||
                        "Unknown League",

                    country:
                        league.country ||
                        league.country_name ||
                        league.league?.country ||
                        "Unknown",

                    season: String(season)
                };
            });

            dispatch({
                type: "SET_LEAGUES",
                payload: formattedLeagues
            });

            console.log("Leagues loaded:", formattedLeagues);

        } catch (error) {
            console.error("API Error:", error);
        }
    };
};
