import { NextResponse } from "next/server";
import { getGameById } from "@/models/gameModel";

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                { error: "Invalid game ID" },
                { status: 400 }
            );
        }

        const game = await getGameById(id);

        if (!game) {
            return NextResponse.json(
                { error: "Game not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { game },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get game error:", error);

        return NextResponse.json(
            { error: "Unable to retrieve game" },
            { status: 500 }
        );
    }
}