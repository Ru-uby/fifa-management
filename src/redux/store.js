
import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";

import authReducer from "./reducers/authReducer";
import leagueReducer from "./reducers/leagueReducer";
import clubReducer from "./reducers/clubReducer";
import playerReducer from "./reducers/playerReducer";
import matchReducer from "./reducers/matchReducer";

import loggerMiddleware from "./loggerMiddleware";

const rootReducer = combineReducers({
    auth: authReducer,
    leagues: leagueReducer,
    clubs: clubReducer,
    players: playerReducer,
    matches: matchReducer
});

// Récupérer les données sauvegardées
let savedState;

try {
    savedState = JSON.parse(localStorage.getItem("fifaState"));
} catch (error) {
    savedState = undefined;
}

// Créer le Store
const store = createStore(
    rootReducer,
    savedState || undefined,
    applyMiddleware(thunk, loggerMiddleware)
);

// Sauvegarder chaque changement
store.subscribe(() => {
    localStorage.setItem(
        "fifaState",
        JSON.stringify(store.getState())
    );
});

export default store;
