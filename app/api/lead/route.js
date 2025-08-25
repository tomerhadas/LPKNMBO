export const dynamic = "force-dynamic"; // מונע קאשינג של Next ל-GET

const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME } = process.env;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requireEnv() {
  const missing = [];
  if (!AIRTABLE_API_KEY) missing.push("AIRTABLE_API_KEY");
  if (!AIRTABLE_BASE_ID) missing.push("AIRTABLE_BASE_ID");
  if (!AIRTABLE_TABLE_NAME) missing.push("AIRTABLE_TABLE_NAME");
  if (missing.length)
    throw new Error("Missing env vars: " + missing.join(", "));
}

export async function POST(request) {
  try {
    requireEnv();

    // ⬇️ קרא את הגוף פעם אחת ודחוף ברירת מחדל ריקה אם יש JSON לא תקין
    const body = await request.json().catch(() => ({}));
    const { name, fullName, email, message, website } = body;

    // ⬇️ HONEYPOT: אם הבוט מילא את השדה המוסתר – לא שולחים לכלום, מחזירים OK "שקט"
    if (website && String(website).trim() !== "") {
      return Response.json({ ok: true });
    }

    // ⬇️ נרמול ולידציה בסיסית
    const FullName = String(fullName || name || "").trim();
    const Email = String(email || "").trim();
    const Message = String(message || "").trim();

    if (!FullName || !Email) {
      return Response.json(
        { error: "fullName/name and email are required" },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(Email)) {
      return Response.json({ error: "Invalid email format" }, { status: 400 });
    }
    if (FullName.length < 2) {
      return Response.json(
        { error: "Full name is too short" },
        { status: 400 }
      );
    }

    // ⬇️ שליחה ל-Airtable
    const airtableRes = await fetch(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(
        AIRTABLE_TABLE_NAME
      )}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          records: [
            {
              fields: {
                FullName,
                Email,
                Message,
                CreatedAt: new Date().toISOString(),
              },
            },
          ],
        }),
      }
    );

    if (!airtableRes.ok) {
      const text = await airtableRes.text();
      return Response.json(
        { error: `Airtable error: ${text}` },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    requireEnv();
    const { searchParams } = new URL(request.url);
    const max = Math.min(Number(searchParams.get("max") || 5), 50);

    const url = new URL(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(
        AIRTABLE_TABLE_NAME
      )}`
    );
    url.searchParams.set("maxRecords", String(max));
    url.searchParams.set("sort[0][field]", "CreatedAt");
    url.searchParams.set("sort[0][direction]", "desc");

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${AIRTABLE_API_KEY}` },
    });

    if (!res.ok) {
      const text = await res.text();
      return Response.json(
        { error: `Airtable error: ${text}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    const items = (data.records || []).map((r) => ({
      id: r.id,
      FullName: r.fields?.FullName || "",
      Email: r.fields?.Email || "",
      Message: r.fields?.Message || "",
      CreatedAt: r.fields?.CreatedAt || r.createdTime,
    }));

    return Response.json({ items });
  } catch (err) {
    return Response.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}
