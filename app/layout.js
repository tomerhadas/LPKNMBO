import "./globals.css";
import { Heebo } from "next/font/google";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "CV Builder — Landing",
  description: "Premium CV landing page with contact form",
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body
        className={
          heebo.className +
          " bg-white text-gray-900 dark:bg-neutral-900 dark:text-gray-100 antialiased"
        }
      >
        {children}
      </body>
    </html>
  );
}
