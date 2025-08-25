"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Spinner from "@/components/ui/Spinner";

export default function SignupForm() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const formEl = e.currentTarget; // שמור רפרנס לפני await
    const form = new FormData(formEl);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      message: String(form.get("message") || "").trim(),
      website: String(form.get("website") || "").trim(), // honeypot
    };

    // ולידציה בסיסית
    if (payload.name.length < 2) {
      setStatus({
        type: "error",
        message: "שם צריך להיות באורך 2 תווים ומעלה.",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setStatus({ type: "error", message: "כתובת אימייל לא תקינה." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d?.error || "שליחה נכשלה, נסה שוב.");
      }

      setStatus({
        type: "success",
        message:
          "מעולה! נרשמת לאתגר 7 הימים. PDF תבנית ATS + הצ׳קליסט בדרך למייל 📧",
      });

      formEl.reset();
      // עדכן את רשימת הנרשמים בצד השני של העמוד
      window.dispatchEvent(new Event("leads-updated"));
    } catch (err) {
      setStatus({ type: "error", message: err.message || "שגיאת רשת." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* honeypot (מוסתר) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            שם מלא
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            אימייל
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            dir="ltr"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            יעד קריירה / הערות
          </label>
          <Textarea
            id="message"
            name="message"
            placeholder="למשל: משרת Frontend ראשונה / מעבר ל-Full-Stack / טכנולוגיות מועדפות…"
          />
        </div>

        {status.message && (
          <div
            className={`rounded-xl px-3 py-2 text-sm border ${
              status.type === "success"
                ? "bg-green-50 text-green-700 border-green-200"
                : "bg-red-50 text-red-700 border-red-200"
            }`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </div>
        )}

        <Button type="submit" disabled={submitting}>
          {submitting && <Spinner />}
          {submitting ? "נרשמ/ת…" : "מצטרפ/ת לאתגר"}
        </Button>

        <p className="text-xs text-gray-500">
          מוגן ופרטי. לא מעבירים פרטים לצד שלישי.
        </p>
      </form>
    </div>
  );
}
