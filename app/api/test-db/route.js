import { pool } from "@/lib/db";

export async function GET() {
    try {
        const result = await pool.query("SELECT NOW()");

        return Response.json({
            message: "Database connected successfully!",
            time: result.rows[0].now,
        });
    } catch (error) {
        console.error("Database error:", error);

        return Response.json(
            { error: "Database connection failed" },
            { status: 500 }
        );
    }
}