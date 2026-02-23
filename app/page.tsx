import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-blue-50">
      {/* Navigation */}
      <nav className="border-b-4 border-blue-600 bg-white/98 backdrop-blur shadow-sm">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✡</span>
            <h1 className="text-2xl font-bold text-blue-700">סטודיו קלוד</h1>
            <p className="text-xs text-gray-500 ml-2">Claude Studio</p>
          </div>
          <div className="flex gap-8">
            <Link href="/features" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">תכונות</Link>
            <Link href="/about" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">אודות</Link>
            <Link href="/contact" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">יצירת קשר</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 py-32">
        <div className="text-center">
          <div className="mb-6 text-6xl">✡</div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-blue-700">
            ברוכים הבאים לסטודיו קלוד
          </h2>
          <p className="text-lg text-blue-600 mb-2 max-w-2xl mx-auto font-medium">
            Welcome to Claude Studio
          </p>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            יישום אינטרנטי מודרני בנוי עם Next.js 16, React 19 ו-Tailwind CSS v4 | A modern web application built with cutting-edge technologies.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/features"
              className="px-8 py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md"
            >
              בחן את התכונות
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-orange-500 text-orange-600 font-medium rounded-lg hover:bg-orange-50 transition"
            >
              צור קשר
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "תכונות", titleEn: "Features", desc: "גלה את היכולות שלנו", descEn: "Discover what we offer", href: "/features" },
          { title: "אודותינו", titleEn: "About Us", desc: "למד את הסיפור שלנו", descEn: "Learn our story", href: "/about" },
          { title: "יצירת קשר", titleEn: "Contact", desc: "צרו קשר איתנו", descEn: "Get in touch with us", href: "/contact" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="p-6 rounded-lg border-2 border-blue-200 hover:border-blue-600 hover:bg-blue-50 transition shadow-sm hover:shadow-md"
          >
            <h3 className="text-xl font-semibold mb-1 text-blue-700">{item.title}</h3>
            <p className="text-sm text-gray-500 mb-2">{item.titleEn}</p>
            <p className="text-blue-600 font-medium">{item.desc}</p>
            <p className="text-sm text-gray-500">{item.descEn}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
