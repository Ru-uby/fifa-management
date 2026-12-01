
import { initialMatches } from "../../initialData";

const matchReducer = (state = initialMatches, action) => {
    switch (action.type) {
        case "ADD_MATCH":
            return [...state, action.payload];

        case "UPDATE_MATCH":
            return state.map(item =>
                item.id === action.payload.id ? action.payload : item
            );

        case "DELETE_MATCH":
            return state.filter(item => item.id !== action.payload);

        default:
            return state;
    }
};

export default matchReducer;
