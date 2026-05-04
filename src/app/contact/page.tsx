"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SectionHeading } from "@/components/site";
import { submitContactForm } from "@/services/googleSheets";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(20),
});

type FormValues = z.infer<typeof schema>;

export default function ContactPage() {
  const [status, setStatus] = useState<string>("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("");
    await submitContactForm(values);
    reset();
    setStatus("Your message has been sent. We will respond shortly.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact Us"
        title="Need help with fit, sizing, or bulk orders?"
        description="Reach out for product guidance, wholesale questions, or order support."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[34px] bg-foreground p-8 text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-white/60">Visit KB Collection</p>
          <div className="mt-6 space-y-4 text-white/75">
            <p>WhatsApp: +00 000 000000</p>
            <p>Email: hello@kbcollection.com</p>
            <p>Location: Online boutique with national delivery</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[34px] border border-black/5 bg-white p-8 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold" htmlFor="name">Name</label>
              <input id="name" {...register("name")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand" />
              {errors.name ? <p className="mt-2 text-sm text-red-600">Please enter your name.</p> : null}
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="email">Email</label>
              <input id="email" {...register("email")} className="mt-2 h-12 w-full rounded-full border border-black/10 px-4 outline-none focus:border-brand" />
              {errors.email ? <p className="mt-2 text-sm text-red-600">Please enter a valid email.</p> : null}
            </div>
          </div>
          <div className="mt-5">
            <label className="text-sm font-semibold" htmlFor="message">Message</label>
            <textarea id="message" rows={6} {...register("message")} className="mt-2 w-full rounded-[28px] border border-black/10 px-4 py-3 outline-none focus:border-brand" />
            {errors.message ? <p className="mt-2 text-sm text-red-600">Please add a message with at least 20 characters.</p> : null}
          </div>
          <button disabled={isSubmitting} className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:bg-brand">
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
          {status ? <p className="mt-4 text-sm text-brand">{status}</p> : null}
        </form>
      </div>
    </div>
  );
}