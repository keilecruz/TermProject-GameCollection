// This is the reviewModel.js file for the GameCollection application.

import { pool } from "@/lib/db";

// Create a review
export async function createReview(userId, gameId, rating, reviewText) {
    const result = await pool.query(
        `INSERT INTO reviews (user_id, game_id, rating, review_text)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
        [userId, gameId, rating, reviewText]
    );

    return result.rows[0];
}

// Get reviews for a game
export async function getGameReviews(gameId) {
    const result = await pool.query(
        `SELECT reviews.*, users.username
     FROM reviews
     JOIN users ON reviews.user_id = users.id
     WHERE reviews.game_id = $1
     ORDER BY reviews.created_at DESC`,
        [gameId]
    );

    return result.rows;
}

// Update a review
export async function updateReview(reviewId, userId, rating, reviewText) {
    const result = await pool.query(
        `UPDATE reviews
         SET rating = $1, review_text = $2
         WHERE id = $3 AND user_id = $4
         RETURNING *`,
        [rating, reviewText, reviewId, userId]
    );

    return result.rows[0];
}

// Delete a review
export async function deleteReview(reviewId, userId) {
    const result = await pool.query(
        `DELETE FROM reviews
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [reviewId, userId]
    );

    return result.rows[0];
}