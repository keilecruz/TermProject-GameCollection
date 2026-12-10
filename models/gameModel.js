// This is the gameModel.js file for the GameCollection application.

import { pool } from "@/lib/db";

// Find a game using its RAWG ID
export async function findGameByRawgId(rawgId) {
    const result = await pool.query(
        "SELECT * FROM games WHERE rawg_id = $1",
        [rawgId]
    );

    return result.rows[0];
}

// Create a new game
export async function createGame(game) {
    const result = await pool.query(
        `INSERT INTO games
        (rawg_id, title, description, genre, platform, cover_image)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [
            game.rawg_id,
            game.title,
            game.description,
            game.genre,
            game.platform,
            game.cover_image,
        ]
    );

    return result.rows[0];
}

// Get all saved games
export async function getAllGames() {
    const result = await pool.query(
        "SELECT * FROM games ORDER BY created_at DESC"
    );

    return result.rows;
}

// Find a saved game using its database ID
export async function getGameById(id) {
    const result = await pool.query(
        "SELECT * FROM games WHERE id = $1",
        [id]
    );

    return result.rows[0];
}