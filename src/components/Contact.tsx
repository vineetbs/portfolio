"use client";
import React, { useState } from "react";
import SectionHeader from "@/components/section-header";
import { Button } from "./ui/button";
import emailjs from "@emailjs/browser";
import { toast, Toaster } from "sonner";
import { DATA } from "@/data/resume";
import Link from "next/link";
import { getErrorMessage, getErrorStatus, logError } from "@/lib/errors";

const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_TEMPLATE_ID,
  publicKey:
    process.env.NEXT_PUBLIC_PUBLIC_KEY ??
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

const ENV_VAR_NAMES: Record<keyof typeof EMAILJS_CONFIG, string> = {
  serviceId: "NEXT_PUBLIC_SERVICE_ID",
  templateId: "NEXT_PUBLIC_TEMPLATE_ID",
  publicKey: "NEXT_PUBLIC_PUBLIC_KEY",
};

function missingEmailJsVars(): string[] {
  return (Object.keys(EMAILJS_CONFIG) as (keyof typeof EMAILJS_CONFIG)[])
    .filter((key) => !EMAILJS_CONFIG[key])
    .map((key) => ENV_VAR_NAMES[key]);
}

function submitErrorMessage(error: unknown): string {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return "You appear to be offline. Check your connection and try again.";
  }

  const status = getErrorStatus(error);
  if (status === 429) {
    return "Too many messages sent. Please wait a moment and try again.";
  }
  if (status !== undefined && status >= 400 && status < 500) {
    return `The contact form is misconfigured (${status}: ${getErrorMessage(
      error
    )}). Please email me directly instead.`;
  }

  return `Something went wrong: ${getErrorMessage(
    error
  )}. Please try again or email me directly.`;
}

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (loading) return;

    const missing = missingEmailJsVars();
    if (missing.length > 0) {
      const message = `Contact form is not configured: missing ${missing.join(
        ", "
      )}.`;
      logError("Contact.config", new Error(message));
      toast.error(`${message} Please email me at ${DATA.contact.email} instead.`);
      return;
    }

    const { serviceId, templateId, publicKey } = EMAILJS_CONFIG as {
      serviceId: string;
      templateId: string;
      publicKey: string;
    };

    setLoading(true);
    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      setFormData({ name: "", email: "", message: "" });
      toast.success("Message sent! I'll get back to you soon.");
    } catch (error) {
      logError("Contact.sendForm", error);
      toast.error(submitErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact">
      <Toaster richColors />
      <div className="space-y-6">
        <SectionHeader
          number="07"
          title="Contact"
          subtitle="Want to work together or just say hi? Drop me a message below, or reach out on socials."
        />

        {/* Social Links Panel */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3">
          {Object.entries(DATA.contact.social).map(([name, social]) => (
            <Link
              key={name}
              href={social.url}
              target="_blank"
              className="group glass flex items-center justify-center sm:justify-start gap-2 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-muted-foreground transition-all duration-300 hover:text-foreground hover:border-primary/30"
            >
              <social.icon className="size-3.5 sm:size-4 shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span className="truncate">{social.name}</span>
            </Link>
          ))}
        </div>

        <div className="section-divider" />

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full glass rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-colors"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                name="from_name"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Email
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full glass rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-colors"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                name="from_email"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">
              Message
            </label>
            <textarea
              placeholder="What are you working on?"
              className="min-h-[120px] w-full glass rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-colors resize-none"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              required
              name="message"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="font-medium rounded-lg"
          >
            {loading ? "Sending..." : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
