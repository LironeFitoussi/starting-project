import Link from "next/link";

export default function About() {
  const team = [
    { name: "Claude", role: "AI Assistant" },
    { name: "Next.js", role: "Framework" },
    { name: "React", role: "UI Library" },
    { name: "Tailwind", role: "Styling" },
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
            <Link href="/features" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">תכונות</Link>
            <Link href="/contact" className="text-sm font-medium text-blue-700 hover:text-orange-500 transition">יצירת קשר</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-blue-700">אודות סטודיו קלוד</h1>
        <p className="text-lg text-blue-600 max-w-3xl font-medium">
          אנחנו בונים את העתיד של פיתוח אינטרנט עם טכנולוגיות מודרניות | Building the future of web development with modern technologies
        </p>
      </section>

      {/* Story Section */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-blue-700">הסיפור שלנו</h2>
            <div className="space-y-4 text-blue-600">
              <p className="font-medium">
                סטודיו קלוד נוצר כהדגמה של שיטות עבודה מודרניות בפיתוח אינטרנט באמצעות הטכנולוגיות העדכניות ביותר.
              </p>
              <p>
                אנחנו מאמינים בבנייה של יישומים שהם לא רק חזקים, אלא גם נהנים להשתמש בהם ולתחזוקה. ההתמקדות שלנו היא בהוצאת חוויית פיתוח מעולה יחד עם חוויית משתמש מעולה.
              </p>
              <p>
                כל החלטה שאנחנו מקבלים מונחית על ידי הערכים הליבה שלנו: פשטות, ביצועים וזמינות.
              </p>
            </div>
          </div>
          <div className="p-8 rounded-lg border-2 border-blue-200 bg-blue-50">
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-blue-300 hover:bg-blue-100 transition">
                <h3 className="font-semibold mb-2 text-blue-700">🚀 חדשנות</h3>
                <p className="text-sm text-blue-600">תמיד חוקרים טכנולוגיות חדישות</p>
              </div>
              <div className="p-4 rounded-lg border border-blue-300 hover:bg-blue-100 transition">
                <h3 className="font-semibold mb-2 text-blue-700">💻 איכות</h3>
                <p className="text-sm text-blue-600">קוד מעולה ושיטות עבודה טובות</p>
              </div>
              <div className="p-4 rounded-lg border border-blue-300 hover:bg-blue-100 transition">
                <h3 className="font-semibold mb-2 text-blue-700">🎯 התמקדות</h3>
                <p className="text-sm text-blue-600">מטרות ברורות וביצוע יעיל</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-bold mb-12 text-center text-blue-700">הסטאק שלנו</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="p-6 rounded-lg border-2 border-blue-200 hover:border-blue-600 hover:bg-blue-50 transition text-center shadow-sm hover:shadow-md"
            >
              <h3 className="text-xl font-semibold mb-1 text-blue-700">{member.name}</h3>
              <p className="text-blue-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-lg border-2 border-orange-300 bg-orange-50 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-blue-700">רוצה ללמוד עוד?</h2>
          <p className="text-blue-600 mb-6 max-w-2xl mx-auto font-medium">
            בדוק את התכונות שלנו או צור קשר אם יש לך שאלות כלשהן | Check out our features or get in touch
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/features"
              className="px-8 py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition shadow-md"
            >
              צפה בתכונות
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-orange-500 text-orange-600 font-medium rounded-lg hover:bg-orange-100 transition"
            >
              צור קשר
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
