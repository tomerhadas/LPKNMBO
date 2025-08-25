export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* בלובי צבעוני ברקע */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white to-gray-100" />
      <div className="absolute w-64 h-64 rounded-full -top-16 -right-24 bg-emerald-300/30 blur-3xl -z-10" />
      <div className="absolute rounded-full -bottom-24 -left-24 h-72 w-72 bg-indigo-300/30 blur-3xl -z-10" />

      <div className="container py-12 space-y-4 text-center md:py-16">
        <span className="inline-block px-3 py-1 text-xs text-white bg-indigo-600 rounded-full">
          CV Builder
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
          אתגר 7 ימים — שדרוג קורות חיים למפתח/ת ג׳וניור
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600">
          קבל כל יום משימה קצרה שתרים את הקורות חיים שלך עם תבנית ATS לרמה הבאה
          תוך 7 ימים בלבד!
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <a
            href="#signup"
            className="rounded-xl bg-gray-900 text-white px-5 py-2.5 font-medium hover:bg-gray-800"
          >
            מצטרפ/ת לאתגר
          </a>
          <a
            href="#why"
            className="rounded-xl bg-white border border-gray-300 px-5 py-2.5 font-medium"
          >
            למה זה עובד?
          </a>
        </div>
      </div>
    </section>
  );
}
