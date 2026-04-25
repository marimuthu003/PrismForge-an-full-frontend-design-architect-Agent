import React, { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabase";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        setLoading(true);
        const { error } = await supabase.auth.signUp({
            email,
            password
        });

        if (error) {
            alert(error.message);
        } else {
            alert("Signup successful! Check your email for verification.");
        }
        setLoading(false);
    };

    const handleLogin = async () => {
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            alert(error.message);
        } else {
            window.location.reload();
        }
        setLoading(false);
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "#020617",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontFamily: "'Inter', sans-serif"
        }}>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    width: "420px",
                    padding: "40px",
                    background: "rgba(30, 41, 59, 0.5)",
                    border: "1px solid #1e293b",
                    borderRadius: "32px",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                }}
            >
                <div style={{ textAlign: "center", marginBottom: "32px" }}>
                    <h1 style={{ 
                        fontSize: "32px", 
                        fontWeight: "800", 
                        marginBottom: "8px",
                        background: "linear-gradient(to right, #fff, #94a3b8)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent"
                    }}>
                        PrismForge
                    </h1>
                    <p style={{ color: "#94a3b8", fontSize: "14px" }}>
                        The Elite AI Frontend Architect
                    </p>
                </div>

                <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "14px", color: "#94a3b8", marginBottom: "8px" }}>Email</label>
                    <input
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "12px 16px",
                            background: "#0f172a",
                            border: "1px solid #334155",
                            borderRadius: "12px",
                            color: "white",
                            outline: "none",
                            fontSize: "15px"
                        }}
                    />
                </div>

                <div style={{ marginBottom: "24px" }}>
                    <label style={{ display: "block", fontSize: "14px", color: "#94a3b8", marginBottom: "8px" }}>Password</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "12px 16px",
                            background: "#0f172a",
                            border: "1px solid #334155",
                            borderRadius: "12px",
                            color: "white",
                            outline: "none",
                            fontSize: "15px"
                        }}
                    />
                </div>

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "14px",
                        background: "white",
                        color: "#020617",
                        border: "none",
                        borderRadius: "12px",
                        fontWeight: "700",
                        cursor: "pointer",
                        fontSize: "16px",
                        transition: "all 0.2s"
                    }}
                >
                    {loading ? "Authenticating..." : "Sign In"}
                </button>

                <div style={{ position: "relative", margin: "24px 0", textAlign: "center" }}>
                    <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "1px", background: "#1e293b" }}></div>
                    <span style={{ position: "relative", background: "#172235", padding: "0 12px", fontSize: "13px", color: "#64748b" }}>or</span>
                </div>

                <button
                    onClick={handleSignup}
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "14px",
                        background: "transparent",
                        color: "white",
                        border: "1px solid #334155",
                        borderRadius: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                        fontSize: "15px",
                        transition: "all 0.2s"
                    }}
                >
                    Create Account
                </button>

                <p style={{ marginTop: "24px", textAlign: "center", fontSize: "12px", color: "#64748b" }}>
                    By continuing, you agree to our Terms of Service.
                </p>
            </motion.div>
        </div>
    );
}