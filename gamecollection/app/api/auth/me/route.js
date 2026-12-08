import { getLoggedInUser } from "@/lib/session";

export async function GET(request) {
    const user = await getLoggedInUser(request);

    return Response.json({
        user: user || null,
    });
}