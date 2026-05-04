"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SectionHeading } from "@/components/site";

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const loginForm = useForm({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm({ resolver: zodResolver(registerSchema) });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Login / Register" title="Access your KB Collection account" />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <button onClick={() => setMode("login")} className={`rounded-[28px] p-6 text-left ${mode === "login" ? "bg-foreground text-white" : "bg-white"}`}>
          Login
        </button>
        <button onClick={() => setMode("register")} className={`rounded-[28px] p-6 text-left ${mode === "register" ? "bg-brand text-white" : "bg-white"}`}>
          Register
        </button>
      </div>

      <div className="mt-8 rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
        {mode === "login" ? (
          <form className="space-y-5">
            <div>
              <label className="text-sm font-semibold">Email</label>
              <input {...loginForm.register("email")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
            <div>
              <label className="text-sm font-semibold">Password</label>
              <input type="password" {...loginForm.register("password")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
            <button className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white">Login</button>
          </form>
        ) : (
          <form className="space-y-5">
            <div>
              <label className="text-sm font-semibold">Name</label>
              <input {...registerForm.register("name")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
            <div>
              <label className="text-sm font-semibold">Email</label>
              <input {...registerForm.register("email")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
            <div>
              <label className="text-sm font-semibold">Password</label>
              <input type="password" {...registerForm.register("password")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
            </div>
            <button className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white">Create account</button>
          </form>
        )}
      </div>
    </div>
  );
}