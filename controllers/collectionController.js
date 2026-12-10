// This is the collectionController.js file for the GameCollection application.

import {
    addToCollection,
    getUserCollection,
    updateCollectionStatus,
    removeFromCollection,
} from "@/models/collectionModel";

import { getLoggedInUser } from "@/lib/session";

// GET: Retrieve the logged-in user's collection
export async function getCollection(request) {
    try {
        const user = await getLoggedInUser(request);

        if (!user) {
            return Response.json(
                { error: "Please log in first" },
                { status: 401 }
            );
        }

        const collection = await getUserCollection(user.id);

        return Response.json({ collection });
    } catch (error) {
        console.error("Get collection error:", error);

        return Response.json(
            { error: "Unable to retrieve collection" },
            { status: 500 }
        );
    }
}

// POST: Add a game to the logged-in user's collection
export async function saveToCollection(request) {
    try {
        const user = await getLoggedInUser(request);

        if (!user) {
            return Response.json(
                { error: "Please log in first" },
                { status: 401 }
            );
        }

        const { gameId } = await request.json();

        if (!gameId) {
            return Response.json(
                { error: "Game ID is required" },
                { status: 400 }
            );
        }

        const collection = await addToCollection(user.id, gameId);

        return Response.json(
            {
                message: "Game added to collection!",
                collection,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Add to collection error:", error);

        if (error.code === "23505") {
            return Response.json(
                { error: "This game is already in your collection" },
                { status: 409 }
            );
        }

        return Response.json(
            { error: "Unable to add game to collection" },
            { status: 500 }
        );
    }
}

// PUT: Update a game's collection status
export async function updateStatus(request, { params }) {
    try {
        const user = await getLoggedInUser(request);

        if (!user) {
            return Response.json(
                { error: "Please log in first" },
                { status: 401 }
            );
        }

        const { id } = await params;
        const { status } = await request.json();

        const allowedStatuses = [
            "Want to Play",
            "Currently Playing",
            "Completed",
            "On Hold",
            "Dropped",
        ];

        if (!status) {
            return Response.json(
                { error: "Status is required" },
                { status: 400 }
            );
        }

        if (!allowedStatuses.includes(status)) {
            return Response.json(
                { error: "Invalid game status" },
                { status: 400 }
            );
        }

        const collection = await updateCollectionStatus(
            id,
            user.id,
            status
        );

        if (!collection) {
            return Response.json(
                { error: "Collection entry not found" },
                { status: 404 }
            );
        }

        return Response.json({
            message: "Game status updated successfully!",
            collection,
        });
    } catch (error) {
        console.error("Update status error:", error);

        return Response.json(
            { error: "Unable to update game status" },
            { status: 500 }
        );
    }
}

// DELETE: Remove a game from the logged-in user's collection
export async function deleteCollectionGame(request, { params }) {
    try {
        const user = await getLoggedInUser(request);

        if (!user) {
            return Response.json(
                { error: "Please log in first" },
                { status: 401 }
            );
        }

        const { id } = await params;

        const deletedGame = await removeFromCollection(
            id,
            user.id
        );

        if (!deletedGame) {
            return Response.json(
                { error: "Collection entry not found" },
                { status: 404 }
            );
        }

        return Response.json({
            message: "Game removed from collection!",
            deletedGame,
        });
    } catch (error) {
        console.error("Delete collection error:", error);

        return Response.json(
            { error: "Unable to remove game" },
            { status: 500 }
        );
    }
}