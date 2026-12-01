
import { initialLeagues } from "../../initialData";

const leagueReducer = (state = initialLeagues, action) => {
    switch (action.type) {

        case "SET_LEAGUES":
            return action.payload;

        case "ADD_LEAGUE":
            return [
                ...state,
                action.payload
            ];

        case "UPDATE_LEAGUE":
            return state.map(league =>
                league.id === action.payload.id
                    ? action.payload
                    : league
            );

        case "DELETE_LEAGUE":
            return state.filter(league =>
                league.id !== action.payload
            );

        default:
            return state;
    }
};

export default leagueReducer;
