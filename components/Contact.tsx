"use client";

import { useState } from "react";
import { Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { orderMessage, site, whatsappLink } from "@/lib/site";

type FormData = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initial: FormData = { name: "", email: "", message: "" };

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Please enter your name.";
  else if (data.name.trim().length < 2) errors.name = "Name is a little too short.";
  if (!data.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (!data.message.trim()) errors.message = "Please write a message.";
  else if (data.message.trim().length < 10)
    errors.message = "Please add a bit more detail (at least 10 characters).";
  return errors;
}

export default function Contact() {
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    const nextErrors = validate(data);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({ type: "error", text: "Please fix the highlighted fields and try again." });
      return;
    }

    const subject = encodeURIComponent(`Website enquiry from ${data.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\nMessage:\n${data.message.trim()}`
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: "success",
      text: "Thank you! Your email app should open with your message ready to send.",
    });
    setData(initial);
    setErrors({});
  };

  return (
    <section id="contact" className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's make something sweet"
          description="Have a question, a custom request, or ready to place an order? We'd love to hear from you."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-5 lg:gap-14">
          <Reveal className="lg:col-span-2">
            <div className="rounded-md border border-line/80 bg-[#FFFCF8] p-8 shadow-[0_8px_30px_rgba(74,46,31,0.04)] sm:p-10">
              <p className="font-serif text-3xl text-chocolate">Order &amp; enquiries</p>
              <p className="mt-4 text-[0.95rem] leading-7 text-chocolate-light">
                For the fastest response, place your order directly on WhatsApp. We&apos;ll
                confirm availability and delivery details with you.
              </p>

              <a
                href={whatsappLink(orderMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8 w-full"
              >
                <MessageCircle size={18} />
                Order on WhatsApp
              </a>

              <div className="mt-10 space-y-6">
                <a
                  href={site.phoneHref}
                  className="group flex items-start gap-4 text-chocolate-light transition-colors hover:text-chocolate"
                >
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-beige text-caramel-dark transition-colors group-hover:bg-caramel group-hover:text-white">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-caramel-dark">
                      Phone
                    </span>
                    <span className="mt-1 block text-[0.95rem]">{site.phone}</span>
                  </span>
                </a>

                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 text-chocolate-light transition-colors hover:text-chocolate"
                >
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-beige text-caramel-dark transition-colors group-hover:bg-caramel group-hover:text-white">
                    <Instagram size={18} />
                  </span>
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-caramel-dark">
                      Instagram
                    </span>
                    <span className="mt-1 block text-[0.95rem]">@maisonpatisserie</span>
                  </span>
                </a>

                <div className="group flex items-start gap-4 text-chocolate-light">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-beige text-caramel-dark">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-caramel-dark">
                      Location
                    </span>
                    <span className="mt-1 block text-[0.95rem]">{site.location}</span>
                  </span>
                </div>

                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-start gap-4 text-chocolate-light transition-colors hover:text-chocolate"
                >
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-beige text-caramel-dark transition-colors group-hover:bg-caramel group-hover:text-white">
                    <Mail size={18} />
                  </span>
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-caramel-dark">
                      Email
                    </span>
                    <span className="mt-1 block text-[0.95rem]">{site.email}</span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-md border border-line/80 bg-[#FFFCF8] p-8 shadow-[0_8px_30px_rgba(74,46,31,0.04)] sm:p-10"
            >
              <p className="font-serif text-3xl text-chocolate">Send a message</p>
              <p className="mt-3 text-[0.95rem] leading-7 text-chocolate-light">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-chocolate">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={data.name}
                    onChange={onChange}
                    className={`field ${errors.name ? "field-error" : ""}`}
                    placeholder="Jane Doe"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-2 text-sm text-[#b85649]" role="alert">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-chocolate">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={data.email}
                    onChange={onChange}
                    className={`field ${errors.email ? "field-error" : ""}`}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-2 text-sm text-[#b85649]" role="alert">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-chocolate">
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={data.message}
                  onChange={onChange}
                  className={`field resize-y ${errors.message ? "field-error" : ""}`}
                  placeholder="Tell us what you'd like to order or ask..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-2 text-sm text-[#b85649]" role="alert">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status ? (
                <div
                  className={`mt-6 rounded-md border px-4 py-3 text-sm leading-6 ${
                    status.type === "success"
                      ? "border-[#c9dcc9] bg-[#f3f8f3] text-[#3f6a4a]"
                      : "border-[#ebd2cd] bg-[#fbf4f2] text-[#a34a3d]"
                  }`}
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                >
                  {status.text}
                </div>
              ) : null}

              <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
                <Send size={16} />
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
