// This is the registration page for the GameCollection application. 
// It allows users to create a new account by providing a username, email, and password. 
// The form includes validation to ensure that the passwords match and handles errors that may occur during the registration process. 
// Upon successful registration, users are redirected to the login page.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(event) {
        event.preventDefault();

        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || "Unable to create account.");
                return;
            }

            router.push("/login");
        } catch (error) {
            console.error("Registration error:", error);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <nav className="navbar">
                <a href="/" className="logo">
                    GAME<span>COLLECTION</span>
                </a>
                <div className="nav-links">
                    <a href="/">Home</a>
                    <a href="/login">Login</a>
                </div>
            </nav>

            <section className="auth-section">
                <div className="auth-form">
                    <h1>Create Account</h1>
                    <p>Join GameCollection and start organizing your games!</p>

                    <form onSubmit={handleRegister}>
                        <label>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            placeholder="Enter your username"
                            required
                        />

                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="Enter your email"
                            required
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Create a password"
                            required
                        />

                        <label>Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            placeholder="Confirm your password"
                            required
                        />

                        {error && <p className="auth-error">{error}</p>}

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating Account..." : "Register"}
                        </button>
                    </form>

                    <p>
                        Already have an account?{" "}
                        <a href="/login">Login here</a>
                    </p>
                </div>
            </section>

            <footer>
                <p>© 2026 GameCollection. All rights reserved.</p>
            </footer>
        </main>
    );
}