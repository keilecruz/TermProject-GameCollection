// This is the collectionModel.js file for the GameCollection application.

import { pool } from "@/lib/db";

// Add a game to a user's collection
export async function addToCollection(userId, gameId) {
    const result = await pool.query(
        `INSERT INTO collections (user_id, game_id)
     VALUES ($1, $2)
     RETURNING *`,
        [userId, gameId]
    );

    return result.rows[0];
}

// Get a user's collection
export async function getUserCollection(userId) {
    const result = await pool.query(
        `SELECT collections.*, games.title, games.cover_image,
            games.genre, games.platform
     FROM collections
     JOIN games ON collections.game_id = games.id
     WHERE collections.user_id = $1
     ORDER BY collections.date_added DESC`,
        [userId]
    );

    return result.rows;
}

export async function updateCollectionStatus(
    collectionId,
    userId,
    status
) {
    const result = await pool.query(
        `UPDATE collections
     SET status = $1
     WHERE id = $2 AND user_id = $3
     RETURNING *`,
        [status, collectionId, userId]
    );

    return result.rows[0];
}

export async function removeFromCollection(collectionId, userId) {
    const result = await pool.query(
        `DELETE FROM collections
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
        [collectionId, userId]
    );

    return result.rows[0];
}