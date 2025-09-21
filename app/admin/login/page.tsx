"use client";
import Button from "@/components/button/Button";
import { TextInput } from "@/components/input";
import { useState } from "react";

export default function Login() {
  const [err, setErr] = useState<string | undefined>();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(undefined);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    if (!res.ok) {
      setErr("Invalid credentials");
      return;
    }
    window.location.href = "/admin/prospects";
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <div className="max-w-md w-full">
        <h2>Admin Sign In</h2>
        <form onSubmit={submit} className="topspace">
          <div className="mb-4">
            <TextInput
              label="Email"
              name="email"
              defaultValue="admin@alma.ai"
            />
          </div>
          <TextInput
            label="Password"
            name="password"
            type="password"
            defaultValue="password"
          />
          {err && <div className="error topspace">{err}</div>}
          <Button variant="primary" className="topspace" type="submit">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}
