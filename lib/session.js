// This is the session.js file for the GameCollection application.

import { pool } from "@/lib/db";

export async function getLoggedInUser(request) {
    try {
        const cookieHeader = request.headers.get("cookie") || "";

        const sessionCookie = cookieHeader
            .split("; ")
            .find((cookie) => cookie.startsWith("sessionToken="));

        if (!sessionCookie) {
            return null;
        }

        const sessionToken = sessionCookie.split("=")[1];

        const result = await pool.query(
            `SELECT users.id, users.username, users.email
             FROM sessions
             JOIN users ON sessions.user_id = users.id
             WHERE sessions.session_token = $1
             AND sessions.expires_at > CURRENT_TIMESTAMP`,
            [sessionToken]
        );

        return result.rows[0] || null;
    } catch (error) {
        console.error("Session error:", error);
        return null;
    }
}