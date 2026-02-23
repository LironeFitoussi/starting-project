import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-foreground/5">
      {/* Navigation */}
      <nav className="border-b border-foreground/10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Claude Studio</h1>
          <div className="flex gap-6">
            <Link href="/features" className="text-sm font-medium hover:text-foreground/80 transition">Features</Link>
            <Link href="/about" className="text-sm font-medium hover:text-foreground/80 transition">About</Link>
            <Link href="/contact" className="text-sm font-medium hover:text-foreground/80 transition">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 py-32">
        <div className="text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to Claude Studio
          </h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            A modern web application built with Next.js 16, React 19, and Tailwind CSS v4. Explore our pages and see what's possible.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/features"
              className="px-8 py-3 bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition"
            >
              Explore Features
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border border-foreground/20 font-medium rounded-lg hover:bg-foreground/5 transition"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Features", desc: "Discover what we offer", href: "/features" },
          { title: "About Us", desc: "Learn our story", href: "/about" },
          { title: "Contact", desc: "Get in touch with us", href: "/contact" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/5 transition"
          >
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-foreground/60">{item.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
