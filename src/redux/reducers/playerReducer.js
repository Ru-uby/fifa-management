
import { initialPlayers } from "../../initialData";

const playerReducer = (state = initialPlayers, action) => {
    switch (action.type) {
        case "ADD_PLAYER":
            return [...state, action.payload];

        case "UPDATE_PLAYER":
            return state.map(item =>
                item.id === action.payload.id ? action.payload : item
            );

        case "DELETE_PLAYER":
            return state.filter(item => item.id !== action.payload);

        default:
            return state;
    }
};

export default playerReducer;
