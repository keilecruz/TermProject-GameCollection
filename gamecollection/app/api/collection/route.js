import {
    getCollection,
    saveToCollection,
} from "@/controllers/collectionController";

// GET: Retrieve a user's collection
export async function GET(request) {
    return getCollection(request);
}

// POST: Add a game to a user's collection
export async function POST(request) {
    return saveToCollection(request);
}