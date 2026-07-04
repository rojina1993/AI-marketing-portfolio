"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { services } from "@/content/services";
import { site } from "@/lib/constants";
import { contactSchema, type ContactInput } from "@/lib/validators";
import { Button, Input, Textarea } from "./ui";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactInput) {
    setStatus("idle");
    const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        phone: values.phone,
        business_name: values.businessName,
        service_interested: values.service,
        message: values.message,
        _subject: "New consultation inquiry from Rojina Ghale Digital website",
        _captcha: "false",
        _template: "table",
      }),
    });

    if (response.ok) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <Input autoComplete="name" placeholder="Your name" {...register("name")} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <Input autoComplete="email" placeholder="you@company.com" {...register("email")} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <Input autoComplete="tel" placeholder="+977..." {...register("phone")} />
        </Field>
        <Field label="Business Name" error={errors.businessName?.message}>
          <Input placeholder="Company or brand" {...register("businessName")} />
        </Field>
      </div>
      <Field label="Service Interested" error={errors.service?.message}>
        <select
          className="focus-ring min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 transition focus:border-blue-400"
          defaultValue=""
          {...register("service")}
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <Textarea placeholder="Tell me what you want to improve, automate, or grow." {...register("message")} />
      </Field>
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Sending..." : "Send Message"} <Send className="ml-2" size={16} />
      </Button>
      {status === "success" ? <p className="rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-700">Thank you. Your message has been sent to {site.email}.</p> : null}
      {status === "error" ? <p className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">Something went wrong. Please email directly at rojinaghale33@gmail.com.</p> : null}
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-800">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-red-600">{error}</span> : null}
    </label>
  );
}
