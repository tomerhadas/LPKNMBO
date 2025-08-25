export default function CTA() {
  return (
    <section className="py-10">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl p-8 md:p-10 text-white">
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600" />
          <h3 className="text-2xl font-semibold mb-2">מוכנים לשדרוג?</h3>
          <p className="text-white/90">
            הצטרפו לאתגר וקבלו PDF תבנית ATS + צ׳קליסט מעשי ל-7 ימים.
          </p>
          <a
            href="#signup"
            className="inline-block mt-5 rounded-xl bg-white text-gray-900 px-5 py-2 font-medium"
          >
            קופצים לטופס ההרשמה
          </a>
        </div>
      </div>
    </section>
  );
}
