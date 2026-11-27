"use client";

import { useState, FormEvent } from "react";
import { Send, Github, Linkedin, Mail, CheckCircle2, Loader2, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedbackMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus("success");
        setFeedbackMessage(data.message || "Your message was delivered successfully to Rudra's inbox!");
        setFormData({ name: "", email: "", subject: "", message: "", website: "" });
        setTimeout(() => {
          setStatus("idle");
          setFeedbackMessage("");
        }, 7000);
      } else {
        setStatus("error");
        setFeedbackMessage(data.error || "Failed to transmit message. Please email rudrapahune@gmail.com directly.");
      }
    } catch {
      setStatus("error");
      setFeedbackMessage("Network connection error. Please email rudrapahune@gmail.com directly.");
    }
  };

  return (
    <section id="contact" className="section-padding relative border-b border-[var(--border-subtle)] bg-surface/40">
      <div className="container-wide">
        <SectionHeading
          number="05"
          label="Scene 05 / Final Transmission"
          title="Initiate Contact"
          description="Open to engineering collaborations, software internships, and technical conversations."
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (5 cols): Editorial Prompt & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-3xl sm:text-4xl text-foreground dark:text-white tracking-tight leading-[1.08]">
                Let&apos;s build something deliberate.
              </h3>
              <p className="font-sans text-[15px] sm:text-base text-muted leading-relaxed">
                Whether you have a technical question, an engineering project, or an internship opportunity, feel free to send a direct message or reach out through my verified channels.
              </p>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-6 space-y-1 font-mono text-xs sm:text-sm">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-light)] font-semibold block mb-3">
                Direct Channels
              </span>

              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 border-b border-[var(--border-subtle)] group hover:px-2 transition-all"
              >
                <span className="flex items-center gap-2.5 font-medium text-foreground">
                  <Github className="w-4 h-4 text-muted group-hover:text-[var(--accent-light)] transition-colors" />
                  GitHub
                </span>
                <span className="text-xs text-muted group-hover:text-[var(--accent-light)] flex items-center gap-1 transition-colors">
                  @rudrapahune-dev <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 border-b border-[var(--border-subtle)] group hover:px-2 transition-all"
              >
                <span className="flex items-center gap-2.5 font-medium text-foreground">
                  <Linkedin className="w-4 h-4 text-muted group-hover:text-[var(--accent-light)] transition-colors" />
                  LinkedIn
                </span>
                <span className="text-xs text-muted group-hover:text-[var(--accent-light)] flex items-center gap-1 transition-colors">
                  Rudra Pahune <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href="mailto:rudrapahune@gmail.com"
                className="flex items-center justify-between py-3.5 border-b border-[var(--border-subtle)] group hover:px-2 transition-all"
              >
                <span className="flex items-center gap-2.5 font-medium text-foreground">
                  <Mail className="w-4 h-4 text-muted group-hover:text-[var(--accent-light)] transition-colors" />
                  Email
                </span>
                <span className="text-xs text-muted group-hover:text-[var(--accent-light)] flex items-center gap-1 transition-colors">
                  rudrapahune@gmail.com <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column (7 cols): Tactile Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 bg-surface border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[var(--border-subtle)]">
                <h4 className="font-heading font-semibold text-lg text-foreground">
                  Direct Dispatch
                </h4>
                <span className="font-mono text-[11px] text-[var(--accent-light)] font-semibold uppercase tracking-wider">
                  Resend API
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
                  <label htmlFor="website-hp">Website</label>
                  <input
                    id="website-hp"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-mono text-muted uppercase tracking-[0.14em] mb-2">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Chen"
                      className="w-full px-4 py-3 text-sm font-sans transition-colors min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-mono text-muted uppercase tracking-[0.14em] mb-2">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 text-sm font-sans transition-colors min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-[11px] font-mono text-muted uppercase tracking-[0.14em] mb-2">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Engineering Collaboration / Inquiry"
                    className="w-full px-4 py-3 text-sm font-sans transition-colors min-h-[44px]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-mono text-muted uppercase tracking-[0.14em] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share context about your project or inquiry..."
                    className="w-full px-4 py-3 text-sm font-sans resize-none transition-colors"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === "sending" || status === "success"}
                    className="arch-btn-primary w-full sm:w-auto cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : status === "success" ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Dispatched</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <span className="text-[11px] font-mono text-muted">
                    Typically responds within 24h
                  </span>
                </div>

                {status === "success" && (
                  <div className="p-4 border border-[#5F2E1B] bg-background text-xs font-mono leading-relaxed flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-light)] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Message Dispatched</p>
                      <p className="text-muted mt-0.5">{feedbackMessage}</p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="p-4 border border-[#5F2E1B] bg-background text-xs font-mono leading-relaxed space-y-2">
                    <p className="font-semibold text-foreground">Transmission Notice:</p>
                    <p className="text-muted">{feedbackMessage}</p>
                    <a
                      href="mailto:rudrapahune@gmail.com"
                      className="inline-flex items-center gap-1.5 underline text-foreground font-medium"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open mail client directly (rudrapahune@gmail.com)</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
