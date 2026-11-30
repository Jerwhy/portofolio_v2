"use client";

import { FormEvent, useState } from "react";
import { SocialLinks } from "./SocialLinks";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      budget: String(formData.get("budget") || ""),
      message: String(formData.get("message") || ""),
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="scroll-bg-text" data-dir="-1">
        <div className="scroll-bg-track">
          <span>
            LET&apos;S WORK TOGETHER •{" "}
            <span className="accent-word">COLLABORATE</span> • START A PROJECT •
            GET IN TOUCH •{" "}
          </span>
          <span>
            LET&apos;S WORK TOGETHER •{" "}
            <span className="accent-word">COLLABORATE</span> • START A PROJECT •
            GET IN TOUCH •{" "}
          </span>
        </div>
      </div>

      <div className="container">
        <div className="contact-wrap">
          <div className="contact-left">
            <div className="section-label">
              <span className="section-num">06</span>
              <span>Contact</span>
            </div>
            <h2 className="contact-heading">
              <span className="cl-line">
                <span>Got a project</span>
              </span>
              <span className="cl-line">
                <span>
                  in mind<span className="accent">?</span>
                </span>
              </span>
            </h2>
            <p className="contact-sub">
              Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif,
              atau kesempatan kolaborasi.
            </p>

            <div className="contact-info-list">
              <a href="mailto:hello@jeremiya.dev" className="contact-info-item">
                <span className="contact-info-label">Email</span>
                <span className="contact-info-val">
                  hello@jeremiya.dev <span className="accent">↗</span>
                </span>
              </a>
              <div className="contact-info-item">
                <span className="contact-info-label">Location</span>
                <span className="contact-info-val">Indonesia, Asia</span>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-label">Response</span>
                <span className="contact-info-val">Within 24 hours</span>
              </div>
            </div>

            <div className="contact-socials">
              <SocialLinks variant="contact" />
            </div>
          </div>

          <div className="contact-right">
            <form
              className="contact-form"
              id="contactForm"
              onSubmit={handleSubmit}
            >
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-budget">Project Budget</label>
                <select id="contact-budget" name="budget">
                  <option value="">Select range...</option>
                  <option>Under $1,000</option>
                  <option>$1,000 — $5,000</option>
                  <option>$5,000 — $15,000</option>
                  <option>$15,000+</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project..."
                  required
                />
              </div>
              <button
                type="submit"
                className="form-submit"
                disabled={status === "sending" || status === "sent"}
                style={
                  status === "sent"
                    ? { background: "#22c55e" }
                    : status === "error"
                      ? { background: "#ef4444", color: "#fff" }
                      : undefined
                }
              >
                <span>
                  {status === "sending"
                    ? "Sending..."
                    : status === "sent"
                      ? "Message Sent! ✓"
                      : status === "error"
                        ? "Failed — Try Again"
                        : "Send Message"}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
