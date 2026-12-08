import { searchGames } from "@/lib/rawg";
import { saveGame } from "@/controllers/gameController";
import { getAllGames } from "@/models/gameModel";

// GET: Search RAWG or retrieve saved games
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const search = searchParams.get("search");

        // If a search term is provided, search RAWG
        if (search) {
            const games = await searchGames(search);
            return Response.json({ games });
        }

        // Otherwise, retrieve games from PostgreSQL
        const games = await getAllGames();

        return Response.json({ games });
    } catch (error) {
        console.error("Get games error:", error);

        return Response.json(
            { error: "Unable to retrieve games" },
            { status: 500 }
        );
    }
}

// POST: Save a game to PostgreSQL
export async function POST(request) {
    return saveGame(request);
}