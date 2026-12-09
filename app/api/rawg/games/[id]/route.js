import { NextResponse } from "next/server";
import { getGameDetails } from "@/lib/rawg";

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                { error: "Invalid game ID" },
                { status: 400 }
            );
        }

        const game = await getGameDetails(id);

        return NextResponse.json(game, { status: 200 });
    } catch (error) {
        console.error("Game details error:", error);

        return NextResponse.json(
            { error: "Unable to retrieve game details" },
            { status: 500 }
        );
    }
}