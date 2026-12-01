
import { initialUsers } from "../../initialData";

const initialState = {
    isAuthenticated: false,
    user: null,
    users: initialUsers
};

const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case "REGISTER":
            return {
                ...state,
                users: [...state.users, action.payload]
            };

        case "LOGIN": {
            const foundUser = state.users.find(
                user =>
                    user.username === action.payload.username &&
                    user.password === action.payload.password
            );

            if (!foundUser) return state;

            return {
                ...state,
                isAuthenticated: true,
                user: foundUser
            };
        }

        case "LOGOUT":
            return {
                ...state,
                isAuthenticated: false,
                user: null
            };

        default:
            return state;
    }
};

export default authReducer;
