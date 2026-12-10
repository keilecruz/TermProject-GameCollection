// This is the sessionModel.js file for the GameCollection application.

import { pool } from "@/lib/db";

// Create a login session
export async function createSession(userId, sessionToken, expiresAt) {
    const result = await pool.query(
        `INSERT INTO sessions (user_id, session_token, expires_at)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [userId, sessionToken, expiresAt]
    );

    return result.rows[0];
}

// Delete a login session
export async function deleteSession(sessionToken) {
    await pool.query(
        "DELETE FROM sessions WHERE session_token = $1",
        [sessionToken]
    );
}