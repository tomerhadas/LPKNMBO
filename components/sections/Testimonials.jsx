export default function Testimonials() {
  const items = [
    {
      name: "עדי • Frontend",
      text: "סידרתי את הקו״ח לפי הצ׳קליסט – קיבלתי 3 זימונים בשבוע.",
    },
    {
      name: "נועם • Full-Stack",
      text: "הטמפלט של ה-ATS חסך לי שעות. סוף סוף נראה מקצועי.",
    },
    { name: "סתיו • QA→Dev", text: "המשימות קצרות וברורות. השדרוג ניכר מיד." },
  ];
  return (
    <section id="testimonials" className="py-12">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
          מה אומרים משתתפים
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {items.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 bg-white border border-gray-200 shadow-card"
            >
              <div className="text-gray-700">{t.text}</div>
              <div className="mt-3 text-sm text-indigo-600 font-medium">
                {t.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
