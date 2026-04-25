// frontend/src/pages/Dashboard.jsx

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabase";

export default function Dashboard() {
    const [prompt, setPrompt] = useState("");
    const [result, setResult] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState("preview");

    const fetchProjects = async () => {
        try {
            const {
                data: { user }
            } = await supabase.auth.getUser();

            if (!user) return;

            const res = await fetch(
                `http://127.0.0.1:8000/projects/?user_id=${user.id}`
            );

            const data = await res.json();

            setProjects(data.projects || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        setLoading(true);

        try {
            const {
                data: { user }
            } = await supabase.auth.getUser();

            if (!user) {
                alert("Please login first");
                setLoading(false);
                return;
            }

            const res = await fetch("http://127.0.0.1:8000/generate/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    prompt: prompt,
                    user_id: user.id
                })
            });

            const data = await res.json();
            
            if (data.status === "success") {
                setResult(data.data);
                setActiveTab("preview");
                fetchProjects();
            } else {
                alert("Generation failed: " + data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Error connecting to server");
        }

        setLoading(false);
    };

    const copyCode = async () => {
        if (!result?.frontend_code) return;

        await navigator.clipboard.writeText(
            result.frontend_code
        );
        alert("Code copied to clipboard!");
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.reload();
    };

    const buildLivePreview = (code) => {
        if (!code) return "";
        if (code.trim().toLowerCase().startsWith("<!doctype") || code.trim().toLowerCase().startsWith("<html")) {
            return code;
        }

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Live Preview</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    </style>
</head>
<body>
${code}
</body>
</html>`;
    };

    const tabStyle = (tab) => ({
        padding: "12px 28px",
        borderRadius: "12px",
        border: "none",
        background: activeTab === tab
            ? "linear-gradient(135deg, #6366F1, #8B5CF6)"
            : "rgba(255,255,255,0.05)",
        color: "white",
        cursor: "pointer",
        fontWeight: activeTab === tab ? "600" : "400",
        fontSize: "14px",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: activeTab === tab ? "0 4px 15px rgba(99, 102, 241, 0.3)" : "none"
    });

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#020617",
                padding: "40px 20px",
                color: "white",
                fontFamily: "'Inter', sans-serif"
            }}
        >
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
                    <div>
                        <h1 style={{ fontSize: "40px", fontWeight: "800", letterSpacing: "-0.02em", marginBottom: "8px", background: "linear-gradient(to right, #fff, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                            PrismForge
                        </h1>
                        <p style={{ color: "#94a3b8", fontSize: "16px" }}>
                            Professional code generation from natural language
                        </p>
                    </div>

                    <button onClick={handleLogout} style={{ padding: "10px 20px", borderRadius: "10px", border: "1px solid #1e293b", background: "transparent", color: "white", cursor: "pointer", fontSize: "14px", fontWeight: "500", transition: "all 0.2s" }}>
                        Logout
                    </button>
                </div>

                {/* Input Area */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <div style={{ background: "rgba(30, 41, 59, 0.5)", border: "1px solid #1e293b", padding: "24px", borderRadius: "24px", marginBottom: "40px", backdropFilter: "blur(12px)" }}>
                        <div style={{ display: "flex", gap: "16px" }}>
                            <input
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Describe the UI you want (e.g. 'A premium fintech dashboard with dark theme')..."
                                style={{ flex: 1, padding: "16px 20px", borderRadius: "14px", border: "1px solid #334155", background: "#0f172a", color: "white", fontSize: "16px", outline: "none", transition: "border-color 0.2s" }}
                            />
                            <button
                                onClick={handleGenerate}
                                disabled={loading}
                                style={{ padding: "16px 32px", borderRadius: "14px", border: "none", background: loading ? "#334155" : "white", color: loading ? "#94a3b8" : "#020617", fontWeight: "700", cursor: loading ? "not-allowed" : "pointer", fontSize: "16px", transition: "all 0.2s" }}
                            >
                                {loading ? "Thinking..." : "Generate"}
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Results Area */}
                {result && (
                    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} style={{ marginBottom: "40px" }}>
                        <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
                            <button onClick={() => setActiveTab("preview")} style={tabStyle("preview")}>
                                🖥️ Live Preview
                            </button>
                            <button onClick={() => setActiveTab("code")} style={tabStyle("code")}>
                                💻 Source Code
                            </button>
                        </div>

                        {activeTab === "preview" ? (
                            <div style={{ background: "#1e293b", borderRadius: "24px", overflow: "hidden", border: "1px solid #334155", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}>
                                <div style={{ background: "#0f172a", padding: "12px 20px", borderBottom: "1px solid #334155", display: "flex", alignItems: "center", gap: "8px" }}>
                                    <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ff5f56" }}></div>
                                    <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ffbd2e" }}></div>
                                    <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#27c93f" }}></div>
                                    <div style={{ marginLeft: "12px", background: "#1e293b", padding: "4px 16px", borderRadius: "6px", fontSize: "12px", color: "#94a3b8" }}>
                                        localhost:3000
                                    </div>
                                </div>
                                <iframe
                                    srcDoc={buildLivePreview(result.frontend_code)}
                                    title="Live UI Preview"
                                    style={{ width: "100%", height: "700px", border: "none", background: "white" }}
                                    sandbox="allow-scripts allow-same-origin"
                                />
                            </div>
                        ) : (
                            <div style={{ background: "#0f172a", borderRadius: "24px", border: "1px solid #334155", overflow: "hidden" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #1e293b" }}>
                                    <span style={{ fontSize: "14px", color: "#94a3b8", fontWeight: "500" }}>index.html</span>
                                    <button onClick={copyCode} style={{ background: "transparent", border: "1px solid #334155", color: "white", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" }}>
                                        Copy Code
                                    </button>
                                </div>
                                <pre style={{ margin: 0, padding: "24px", maxHeight: "600px", overflow: "auto", fontSize: "13px", lineHeight: "1.6", color: "#e2e8f0", fontFamily: "'Fira Code', monospace" }}>
                                    {result.frontend_code}
                                </pre>
                            </div>
                        )}
                    </motion.div>
                )}

                {/* Saved Projects */}
                <div style={{ background: "rgba(30, 41, 59, 0.3)", border: "1px solid #1e293b", padding: "32px", borderRadius: "24px" }}>
                    <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "24px" }}>Recent Generations</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
                        {projects.length === 0 && <p style={{ color: "#64748b" }}>No generations yet.</p>}
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                onClick={() => { setResult(project); setActiveTab("preview"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                                style={{ padding: "20px", background: "#0f172a", border: "1px solid #1e293b", borderRadius: "16px", cursor: "pointer", transition: "all 0.2s" }}
                                onMouseOver={(e) => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                onMouseOut={(e) => { e.currentTarget.style.borderColor = "#1e293b"; e.currentTarget.style.transform = "translateY(0)"; }}
                            >
                                <p style={{ fontWeight: "600", fontSize: "15px", marginBottom: "8px", color: "#f8fafc", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                    {project.user_prompt}
                                </p>
                                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: project.review_status === "approved" ? "#10b981" : "#f59e0b" }}></div>
                                    <span style={{ fontSize: "12px", color: "#64748b", textTransform: "capitalize" }}>{project.review_status || "Pending"}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}