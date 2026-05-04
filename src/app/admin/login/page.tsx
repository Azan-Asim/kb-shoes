"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SectionHeading } from "@/components/site";

const schema = z.object({
  email: z.string().min(2),
  password: z.string().min(6),
});

type FormValues = z.infer<typeof schema>;

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const router = useRouter();
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: FormValues) => {
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as { message?: string };
      setError(data.message ?? "Unable to sign in.");
      return;
    }

    router.replace("/admin");
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Admin Access"
        title="Authorized dashboard sign in"
        description="Only dashboard credentials stored in environment variables can unlock the management area."
      />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5 rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
        <div>
          <label className="text-sm font-semibold" htmlFor="email">Username</label>
          <input id="email" {...register("email")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
          {errors.email ? <p className="mt-2 text-sm text-red-600">Required.</p> : null}
        </div>
        <div>
          <label className="text-sm font-semibold" htmlFor="password">Password</label>
          <input id="password" type="password" {...register("password")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4" />
          {errors.password ? <p className="mt-2 text-sm text-red-600">Required.</p> : null}
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button disabled={isSubmitting} className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:bg-brand">
          {isSubmitting ? "Signing in..." : "Enter dashboard"}
        </button>
      </form>
    </div>
  );
}
