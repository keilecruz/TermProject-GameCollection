// This is the gameController.js file for the GameCollection application.

import {
    findGameByRawgId,
    createGame,
} from "@/models/gameModel";

export async function saveGame(request) {
    try {
        const {
            rawg_id,
            title,
            description,
            genre,
            platform,
            cover_image,
        } = await request.json();

        // Check required fields
        if (!rawg_id || !title) {
            return Response.json(
                { error: "Game ID and title are required" },
                { status: 400 }
            );
        }

        // Check if the game already exists
        const existingGame = await findGameByRawgId(rawg_id);

        if (existingGame) {
            return Response.json(
                { error: "Game already exists" },
                { status: 409 }
            );
        }

        // Save the game
        const game = await createGame({
            rawg_id,
            title,
            description,
            genre,
            platform,
            cover_image,
        });

        return Response.json(
            {
                message: "Game added successfully!",
                game,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Save game error:", error);

        return Response.json(
            { error: "Unable to save game" },
            { status: 500 }
        );
    }
}