import Link from "next/link";

export default function Features() {
  const features = [
    {
      title: "Next.js 16",
      description: "Latest version with App Router, Server Components, and optimized performance.",
      icon: "⚡",
    },
    {
      title: "React 19",
      description: "Modern React with the latest hooks, concurrent rendering, and improved DX.",
      icon: "⚛️",
    },
    {
      title: "TypeScript",
      description: "Full type safety for your application with strict mode enabled.",
      icon: "🔒",
    },
    {
      title: "Tailwind CSS v4",
      description: "Utility-first CSS with the new @import syntax and amazing DX.",
      icon: "🎨",
    },
    {
      title: "Dark Mode",
      description: "Automatic dark mode support with system preference detection.",
      icon: "🌙",
    },
    {
      title: "Responsive Design",
      description: "Mobile-first, fully responsive layouts that work on any device.",
      icon: "📱",
    },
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
            <Link href="/about" className="text-sm font-medium hover:text-foreground/80 transition">About</Link>
            <Link href="/contact" className="text-sm font-medium hover:text-foreground/80 transition">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Features</h1>
        <p className="text-lg text-foreground/70 max-w-2xl">
          Everything you need to build modern web applications with best practices built in.
        </p>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/5 transition"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-lg border border-foreground/10 bg-foreground/5 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Check out the documentation and start building amazing things today.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
