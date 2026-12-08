import {
    updateStatus,
    deleteCollectionGame,
} from "@/controllers/collectionController";

// PUT: Update a game's status
export async function PUT(request, context) {
    return updateStatus(request, context);
}

// DELETE: Remove a game from a collection
export async function DELETE(request, context) {
    return deleteCollectionGame(request, context);
}