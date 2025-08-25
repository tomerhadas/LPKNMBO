import SignupForm from "@/components/sections/SignupForm";

export default function SignupSection() {
  return (
    <section id="signup" className="relative py-12 md:py-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-indigo-50" />
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-6">
          <h2 className="text-3xl font-bold">מצטרפ/ת לאתגר 7 הימים</h2>
          <p className="text-gray-600">
            מלא/י פרטים ונשלח מייל פתיחה עם ה-PDF והצ׳קליסט.
          </p>
        </div>
        <div className="max-w-xl mx-auto">
          <SignupForm />
        </div>
      </div>
    </section>
  );
}
