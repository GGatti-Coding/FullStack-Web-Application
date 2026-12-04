/*
 * File: components/AdminLogin.tsx
 * Name: Guilherme Gatti
 * Date: December 4, 2026
 * Description: Login box for the IMR admin.
 * Input: It receives isAdmin (true when an admin is logged in). The user types an
 * email and password.
 * Processing: It signs in with Supabase Auth and shows any error. The page reacts to
 * the login through onAuthStateChange in MovieBoard. Logout ends the session.
 * Output: It displays the login form, or a "Logged in as admin" message with a Log out button.
 */

"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const AdminLogin = ({ isAdmin }: { isAdmin: boolean }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // ---- Sign in with email and password ----
    const handleLogin = async (event: React.FormEvent) => {
        event.preventDefault();
        setError("");
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            setError(error.message);
        }
    };

    // ---- Sign out ----
    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    // ---- Logged in: show status and logout button ----
    if (isAdmin) {
        return (
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">Logged in as admin</p>
                <button
                    onClick={handleLogout}
                    className="rounded-lg px-3 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                    Log out
                </button>
            </div>
        );
    }

    // ---- Logged out: show login form ----
    return (
        <form
            onSubmit={handleLogin}
            className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-2"
        >
            <h2 className="text-lg font-bold text-slate-900">Admin login</h2>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2"
                required
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2"
                required
            />
            <p className="text-sm text-rose-700">{error}</p>
            <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
                Log in
            </button>
        </form>
    );
};

export default AdminLogin;