// This is the authController.js file for the GameCollection application.

import {
    createUser,
    findUserByEmail,
} from "@/models/userModel";

import {
    createSession,
    deleteSession,
} from "@/models/sessionModel";

import { randomBytes } from "crypto";

// Register
export async function registerUser(request) {
    try {
        const { username, email, password } = await request.json();

        if (!username || !email || !password) {
            return Response.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        const existingUser = await findUserByEmail(
            email.trim().toLowerCase()
        );

        if (existingUser) {
            return Response.json(
                { error: "Email is already registered" },
                { status: 409 }
            );
        }

        const user = await createUser(
            username.trim(),
            email.trim().toLowerCase(),
            password
        );

        return Response.json(
            {
                message: "Account created successfully!",
                user,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Registration error:", error);

        return Response.json(
            { error: "Registration failed" },
            { status: 500 }
        );
    }
}

// Login
export async function loginUser(request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return Response.json(
                { error: "Email and password are required" },
                { status: 400 }
            );
        }

        const user = await findUserByEmail(
            email.trim().toLowerCase()
        );

        if (!user || password !== user.password) {
            return Response.json(
                { error: "Invalid email or password" },
                { status: 401 }
            );
        }

        // Create a session token
        const sessionToken = randomBytes(32).toString("hex");

        // Set session expiration to 7 days
        const expiresAt = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        );

        await createSession(user.id, sessionToken, expiresAt);

        // Create login cookie
        const cookie = [
            `sessionToken=${sessionToken}`,
            "HttpOnly",
            "SameSite=Lax",
            "Path=/",
            "Max-Age=604800",
            ...(process.env.NODE_ENV === "production" ? ["Secure"] : []),
        ].join("; ");

        return Response.json(
            {
                message: "Login successful!",
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                },
            },
            {
                headers: {
                    "Set-Cookie": cookie,
                },
            }
        );
    } catch (error) {
        console.error("Login error:", error);

        return Response.json(
            { error: "Login failed" },
            { status: 500 }
        );
    }
}

// Logout
export async function logoutUser(request) {
    try {
        const cookieHeader = request.headers.get("cookie") || "";

        const sessionCookie = cookieHeader
            .split("; ")
            .find((cookie) => cookie.startsWith("sessionToken="));

        if (sessionCookie) {
            const sessionToken = sessionCookie.split("=")[1];

            await deleteSession(sessionToken);
        }

        return Response.json(
            {
                message: "Logout successful!",
            },
            {
                headers: {
                    "Set-Cookie":
                        "sessionToken=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0",
                },
            }
        );
    } catch (error) {
        console.error("Logout error:", error);

        return Response.json(
            { error: "Logout failed" },
            { status: 500 }
        );
    }
}