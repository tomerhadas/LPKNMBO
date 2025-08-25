"use client";
import { useEffect, useState } from "react";
import Spinner from "@/components/ui/Spinner";

export default function RecentLeads() {
  const [leads, setLeads] = useState(null); // null = טוען

  async function load() {
    setLeads(null);
    try {
      const res = await fetch("/api/lead?max=5", { cache: "no-store" });
      const data = await res.json();
      setLeads(res.ok ? data.items || [] : []);
    } catch {
      setLeads([]);
    }
  }

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener("leads-updated", handler);
    return () => window.removeEventListener("leads-updated", handler);
  }, []);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
      <h3 className="text-xl font-semibold mb-4 text-center md:text-right">
        נרשמו לאחרונה
      </h3>

      {leads === null && (
        <div className="flex items-center justify-center py-8 text-gray-500">
          <Spinner className="h-5 w-5 mr-2" /> טוען נתונים…
        </div>
      )}

      {leads !== null && (
        <ul className="text-sm divide-y divide-gray-200">
          {leads.length === 0 && (
            <li className="text-gray-500 py-2">אין נתונים להצגה עדיין.</li>
          )}
          {leads.map((x) => (
            <li key={x.id} className="py-3">
              <div className="font-medium text-center md:text-right">
                {x.FullName} <span className="text-gray-500">({x.Email})</span>
              </div>
              {x.Message && (
                <div className="text-gray-600 mt-1">{x.Message}</div>
              )}
              <div className="text-gray-400 text-xs mt-1">
                {new Date(x.CreatedAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
