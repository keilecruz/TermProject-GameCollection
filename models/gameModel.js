// 

import { pool } from "@/lib/db";

export async function findGameByRawgId(rawgId) {
    const result = await pool.query(
        "SELECT * FROM games WHERE rawg_id = $1",
        [rawgId]
    );

    return result.rows[0];
}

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

export async function getAllGames() {
    const result = await pool.query(
        "SELECT * FROM games ORDER BY created_at DESC"
    );

    return result.rows;
}