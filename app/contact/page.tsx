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
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-blue-50">
      {/* Navigation */}
      <nav className="border-b-4 border-blue-600 bg-white/98 backdrop-blur shadow-sm sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-700 hover:text-orange-500 transition">
            ✡ סטודיו קלוד
          </Link>
          <div className="flex gap-8">
            <Link href="/" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">דף הבית</Link>
            <Link href="/features" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">תכונות</Link>
            <Link href="/about" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">אודות</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-blue-700">צור קשר</h1>
        <p className="text-lg text-blue-600 max-w-2xl font-medium">
          יש לך שאלות? היינו שמחים לשמוע ממך | Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </section>

      {/* Contact Section */}
      <section className="mx-auto max-w-2xl px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-2 text-blue-700">📧 דוא"ל</h3>
              <p className="text-blue-600">hello@claudestudio.com</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2 text-blue-700">🌐 מיקום</h3>
              <p className="text-blue-600">תל אביב, ישראל</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2 text-blue-700">⏰ זמינות</h3>
              <p className="text-blue-600">ראשון עד חמישי, 9:00 - 17:00 IST</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2 text-blue-700">💬 התחבר</h3>
              <div className="flex gap-4">
                <a href="#" className="text-blue-600 hover:text-orange-500 transition font-medium">טוויטר</a>
                <a href="#" className="text-blue-600 hover:text-orange-500 transition font-medium">GitHub</a>
                <a href="#" className="text-blue-600 hover:text-orange-500 transition font-medium">LinkedIn</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-lg border-2 border-blue-200 bg-blue-50">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-2xl font-bold mb-2 text-blue-700">תודה רבה!</h3>
                <p className="text-blue-600 font-medium">ההודעה שלך נשלחה בהצלחה. נחזור אליך בקרוב!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-blue-700">
                    שם
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 rounded-lg border-2 border-blue-200 bg-white focus:outline-none focus:border-blue-600 transition text-blue-700"
                    placeholder="השם שלך"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-blue-700">
                    דוא"ל
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 rounded-lg border-2 border-blue-200 bg-white focus:outline-none focus:border-blue-600 transition text-blue-700"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2 text-blue-700">
                    נושא
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-2 rounded-lg border-2 border-blue-200 bg-white focus:outline-none focus:border-blue-600 transition text-blue-700"
                    placeholder="על מה זה?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-blue-700">
                    הודעה
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border-2 border-blue-200 bg-white focus:outline-none focus:border-blue-600 transition resize-none text-blue-700"
                    placeholder="ההודעה שלך..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  {loading ? "נשלח..." : "שלח הודעה"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
