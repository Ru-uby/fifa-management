
export const initialUsers = [
    {
        id: 1,
        nom: "Admin",
        prenom: "FIFA",
        username: "admin",
        email: "admin@fifa.com",
        password: "1234"
    }
];

export const initialLeagues = [
    { id: 1, name: "Premier League", country: "England", season: "2025/2026", year: 2026, statistics: { matchs: 0, clubs: 2 }, status: "Active" },
    { id: 2, name: "La Liga", country: "Spain", season: "2025/2026", year: 2026, statistics: { matchs: 0, clubs: 2 }, status: "Active" },
    { id: 3, name: "Botola Pro", country: "Morocco", season: "2025/2026", year: 2026, statistics: { matchs: 0, clubs: 2 }, status: "Active" },
    { id: 4, name: "Serie A", country: "Italy", season: "2025/2026", year: 2026, statistics: { matchs: 0, clubs: 1 }, status: "Active" }
];

export const initialClubs = [
    { id: 1, name: "Manchester City", country: "Angleterre", leagueId: 1 },
    { id: 2, name: "Arsenal", country: "Angleterre", leagueId: 1 },
    { id: 3, name: "Real Madrid", country: "Spain", leagueId: 2 },
    { id: 4, name: "FC Barcelona", country: "Spain", leagueId: 2 },
    { id: 5, name: "Wydad AC", country: "Morocco", leagueId: 3 },
    { id: 6, name: "Raja CA", country: "Morocco", leagueId: 3 },
    { id: 7, name: "AC Milan", country: "Italy", leagueId: 4 }
];

export const initialPlayers = [
    { id: 1, name: "Erling Haaland", position: "Attaquant", clubId: 1, age: 25 },
    { id: 2, name: "Phil Foden", position: "Milieu", clubId: 1, age: 25 },
    { id: 3, name: "Bukayo Saka", position: "Attaquant", clubId: 2, age: 24 },
    { id: 4, name: "Jude Bellingham", position: "Milieu", clubId: 3, age: 22 },
    { id: 5, name: "Lamine Yamal", position: "Attaquant", clubId: 4, age: 18 },
    { id: 6, name: "Yahia Attiyat Allah", position: "Défenseur", clubId: 5, age: 31 },
    { id: 7, name: "Rafael Leão", position: "Attaquant", clubId: 7, age: 26 }
];

export const initialMatches = [
    { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: "2026-01-10", homeScore: 2, awayScore: 1, status: "Terminé" },
    { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: "2026-01-15", homeScore: 2, awayScore: 2, status: "Terminé" },
    { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: "2026-11-22", homeScore: null, awayScore: null, status: "À venir" },
    { id: 4, leagueId: 4, homeClubId: 7, awayClubId: 3, date: "2026-11-25", homeScore: null, awayScore: null, status: "À venir" },
    { id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1, date: "2026-11-28", homeScore: null, awayScore: null, status: "À venir" }
];
