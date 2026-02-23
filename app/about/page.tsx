import Link from "next/link";

export default function About() {
  const team = [
    { name: "Claude", role: "AI Assistant" },
    { name: "Next.js", role: "Framework" },
    { name: "React", role: "UI Library" },
    { name: "Tailwind", role: "Styling" },
  ];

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
            <Link href="/contact" className="text-sm font-medium hover:text-foreground/80 transition">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">About Claude Studio</h1>
        <p className="text-lg text-foreground/70 max-w-3xl">
          We're building the future of web development with modern technologies and best practices.
        </p>
      </section>

      {/* Story Section */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-foreground/70">
              <p>
                Claude Studio was created as a demonstration of modern web development practices using the latest technologies available.
              </p>
              <p>
                We believe in building applications that are not only powerful but also enjoyable to use and maintain. Our focus is on creating a great developer experience alongside an excellent user experience.
              </p>
              <p>
                Every decision we make is guided by our core values: simplicity, performance, and reliability.
              </p>
            </div>
          </div>
          <div className="p-8 rounded-lg border border-foreground/10 bg-foreground/5">
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-foreground/10 hover:bg-foreground/5 transition">
                <h3 className="font-semibold mb-2">🚀 Innovation</h3>
                <p className="text-sm text-foreground/70">Always exploring cutting-edge technologies</p>
              </div>
              <div className="p-4 rounded-lg border border-foreground/10 hover:bg-foreground/5 transition">
                <h3 className="font-semibold mb-2">💻 Quality</h3>
                <p className="text-sm text-foreground/70">Code excellence and best practices</p>
              </div>
              <div className="p-4 rounded-lg border border-foreground/10 hover:bg-foreground/5 transition">
                <h3 className="font-semibold mb-2">🎯 Focus</h3>
                <p className="text-sm text-foreground/70">Clear goals and efficient execution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/5 transition text-center"
            >
              <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
              <p className="text-foreground/60">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-lg border border-foreground/10 bg-foreground/5 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Interested in learning more?</h2>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Check out our features or get in touch with any questions you may have.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/features"
              className="px-8 py-3 bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition"
            >
              View Features
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border border-foreground/20 font-medium rounded-lg hover:bg-foreground/5 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
