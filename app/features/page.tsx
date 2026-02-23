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
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-blue-50">
      {/* Navigation */}
      <nav className="border-b-4 border-blue-600 bg-white/98 backdrop-blur shadow-sm sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-700 hover:text-orange-500 transition">
            ✡ סטודיו קלוד
          </Link>
          <div className="flex gap-8">
            <Link href="/" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">דף הבית</Link>
            <Link href="/about" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">אודות</Link>
            <Link href="/contact" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">יצירת קשר</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-blue-700">התכונות שלנו</h1>
        <p className="text-lg text-blue-600 max-w-2xl font-medium">
          כל מה שאתה צריך לבנות יישומי אינטרנט מודרניים | Everything you need to build modern web applications
        </p>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-lg border-2 border-blue-200 hover:border-blue-600 hover:bg-blue-50 transition shadow-sm hover:shadow-md"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-blue-700">{feature.title}</h3>
              <p className="text-blue-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-lg border-2 border-orange-300 bg-orange-50 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-blue-700">מוכנים להתחיל?</h2>
          <p className="text-blue-600 mb-6 max-w-2xl mx-auto font-medium">
            בדוק את התיעוד והתחל לבנות דברים מדהימים כיום | Check out the documentation and start building
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md"
          >
            צור קשר
          </Link>
        </div>
      </section>
    </div>
  );
}
