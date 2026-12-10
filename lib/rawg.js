// This is the rawg.js file for the GameCollection application.

const RAWG_API_URL = "https://api.rawg.io/api";

// Search for games
export async function searchGames(search) {
    const url = new URL(`${RAWG_API_URL}/games`);

    url.searchParams.set("key", process.env.RAWG_API_KEY);
    url.searchParams.set("search", search);
    url.searchParams.set("page_size", "12");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch games from RAWG");
    }

    const data = await response.json();

    return data.results;
}

// Get details for one game
export async function getGameDetails(rawgId) {
    const url = `${RAWG_API_URL}/games/${rawgId}?key=${process.env.RAWG_API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch game details from RAWG");
    }

    return await response.json();
}