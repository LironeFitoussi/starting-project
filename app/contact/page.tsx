"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitted(true);
    setLoading(false);

    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      e.currentTarget.reset();
    }, 3000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-foreground/5">
      {/* Navigation */}
      <nav className="border-b border-foreground/10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:opacity-80 transition">
            Claude Studio
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-sm font-medium hover:text-foreground/80 transition">Home</Link>
            <Link href="/features" className="text-sm font-medium hover:text-foreground/80 transition">Features</Link>
            <Link href="/about" className="text-sm font-medium hover:text-foreground/80 transition">About</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
        <p className="text-lg text-foreground/70 max-w-2xl">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </section>

      {/* Contact Section */}
      <section className="mx-auto max-w-2xl px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">📧 Email</h3>
              <p className="text-foreground/70">hello@claudestudio.com</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">🌐 Location</h3>
              <p className="text-foreground/70">San Francisco, CA</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">⏰ Availability</h3>
              <p className="text-foreground/70">Monday - Friday, 9 AM - 5 PM PST</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">💬 Connect</h3>
              <div className="flex gap-4">
                <a href="#" className="text-foreground/70 hover:text-foreground transition">Twitter</a>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">GitHub</a>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">LinkedIn</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-lg border border-foreground/10 bg-foreground/5">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-2xl font-bold mb-2">Thank you!</h3>
                <p className="text-foreground/70">Your message has been sent successfully. We'll get back to you soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-foreground/20 bg-background focus:outline-none focus:border-foreground/50 transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-foreground/20 bg-background focus:outline-none focus:border-foreground/50 transition"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-foreground/20 bg-background focus:outline-none focus:border-foreground/50 transition"
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-foreground/20 bg-background focus:outline-none focus:border-foreground/50 transition resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
