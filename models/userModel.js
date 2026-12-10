// This is the userModel.js file for the GameCollection application.

import { pool } from "@/lib/db";

export async function createUser(username, email, password) {
    const result = await pool.query(
        `INSERT INTO users (username, email, password)
     VALUES ($1, $2, $3)
     RETURNING id, username, email, created_at`,
        [username, email, password]
    );

    return result.rows[0];
}

export async function findUserByEmail(email) {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    return result.rows[0];
}