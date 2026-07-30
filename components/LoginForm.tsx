"use client";
import { FormEvent, useState } from "react";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") })
    });
    const data = await res.json(); setLoading(false);
    if (!res.ok) return setError(data.error || "Login failed.");
    const route = data.role === "ADMIN" ? "/admin" : data.role === "TRAINER" ? "/trainer" : "/student";
   console.log("Redirecting to:", route);

window.location.href = route;
  }

  return <form onSubmit={submit} style={{display:"grid",gap:14}}>
    <label>Email<input name="email" type="email" required placeholder="you@vidyainstitutions.com" style={input}/></label>
    <label>Password<input name="password" type="password" required placeholder="••••••••" style={input}/></label>
    {error && <div style={{background:"#fff0f0",color:"#8b0000",padding:12,borderRadius:8}}>{error}</div>}
    <button className="btn btn-primary" disabled={loading}>{loading ? "Signing in..." : "Secure Login"}</button>
  </form>;
}
const input = {width:"100%",padding:"13px",marginTop:"7px",border:"1px solid #d8c9c9",borderRadius:"8px",fontSize:"15px"} as const;
