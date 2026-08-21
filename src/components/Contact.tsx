"use client";
import React, { useState } from "react";
import SectionHeader from "@/components/section-header";
import { Button } from "./ui/button";
import emailjs from "@emailjs/browser";
import { toast, Toaster } from "sonner";
import { DATA } from "@/data/resume";
import Link from "next/link";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in every field.");
      return;
    }

    if (
      name.length > MAX_NAME_LENGTH ||
      email.length > MAX_EMAIL_LENGTH ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      toast.error("That message is too long. Please shorten it.");
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY || process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error("EmailJS keys missing. Please set NEXT_PUBLIC_SERVICE_ID, NEXT_PUBLIC_TEMPLATE_ID, and NEXT_PUBLIC_PUBLIC_KEY in .env.local or Vercel.");
      return;
    }

    setLoading(true);
    emailjs
      .sendForm(
        serviceId,
        templateId,
        e.target as HTMLFormElement,
        publicKey
      )
      .then(() => {
        setFormData({ name: "", email: "", message: "" });
        toast.success("Message sent! I'll get back to you soon.");
      })
      .catch(() => {
        toast.error("Something went wrong. Please try again.");
      })
      .finally(() => setLoading(false));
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
              rel="noopener noreferrer"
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
                maxLength={MAX_NAME_LENGTH}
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
                maxLength={MAX_EMAIL_LENGTH}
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
              maxLength={MAX_MESSAGE_LENGTH}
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
