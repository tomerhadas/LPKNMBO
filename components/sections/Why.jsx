export default function Why() {
  return (
    <section id="why" className="relative py-10 md:py-14">
      {/* רקע צבעוני עדין */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50" />
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="inline-block rounded-full bg-indigo-600 text-white text-xs px-3 py-1">
            CV Builder
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">למה האתר הזה קיים?</h2>
          <p className="text-gray-700">
            כי קורות חיים הם כרטיס הביקור שלך. באתגר של 7 ימים תקבל/י מסלול קצר
            ומדויק שממיר קו״ח “בסדר” לקו״ח שמייצר ראיונות: שדרוג ניסוחים, מבנה
            מותאם ATS, ודוגמאות לפני/אחרי.
          </p>
        </div>

        {/* 3 קלפים צבעוניים */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <div className="rounded-2xl p-5 bg-white shadow-card border border-indigo-100">
            <div className="w-10 h-10 grid place-items-center rounded-xl bg-indigo-600 text-white font-bold">
              1
            </div>
            <h3 className="mt-3 font-semibold">מבנה נכון</h3>
            <p className="text-gray-600 text-sm">
              כותרות, היררכיה וטמפלט ATS שגורם לסורקים להבין אותך מיד.
            </p>
          </div>
          <div className="rounded-2xl p-5 bg-white shadow-card border border-emerald-100">
            <div className="w-10 h-10 grid place-items-center rounded-xl bg-emerald-600 text-white font-bold">
              2
            </div>
            <h3 className="mt-3 font-semibold">סיפור חזק</h3>
            <p className="text-gray-600 text-sm">
              ניסוח הישגים אמיתי, עם מספרים ותוצאות במקום “עבדתי על…”.
            </p>
          </div>
          <div className="rounded-2xl p-5 bg-white shadow-card border border-sky-100">
            <div className="w-10 h-10 grid place-items-center rounded-xl bg-sky-600 text-white font-bold">
              3
            </div>
            <h3 className="mt-3 font-semibold">צעדים קצרים</h3>
            <p className="text-gray-600 text-sm">
              כל יום משימה קטנה – בלי להציף, עם התקדמות שמרגישים.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
