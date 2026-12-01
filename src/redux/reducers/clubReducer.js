
import { initialClubs } from "../../initialData";

const clubReducer = (state = initialClubs, action) => {
    switch (action.type) {
        case "ADD_CLUB":
            return [...state, action.payload];

        case "UPDATE_CLUB":
            return state.map(item =>
                item.id === action.payload.id ? action.payload : item
            );

        case "DELETE_CLUB":
            return state.filter(item => item.id !== action.payload);

        default:
            return state;
    }
};

export default clubReducer;
