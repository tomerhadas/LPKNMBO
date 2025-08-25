export default function Benefits() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
      <h3 className="text-xl font-semibold mb-4">מה מקבלים באתגר?</h3>
      <ul className="space-y-3 text-gray-700">
        <li>• PDF תבנית קו״ח מותאמת ATS</li>
        <li>• צ׳קליסט 7 ימים עם משימה יומית קצרה</li>
        <li>• דוגמאות לפני/אחרי + טיפים של מגייסים</li>
      </ul>

      <div className="mt-6 rounded-xl bg-gray-50 p-4 border border-gray-200 text-sm text-gray-600">
        <p className="font-medium mb-1">איך זה עובד?</p>
        <p>
          נרשמים בטופס → מקבלים מייל פתיחה עם ה-PDF והצ׳קליסט → כל יום משימה
          קצרה לשדרוג ממוקד.
        </p>
      </div>
    </div>
  );
}
