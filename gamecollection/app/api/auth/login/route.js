import { loginUser } from "@/controllers/authController";

export async function POST(request) {
    return loginUser(request);
}