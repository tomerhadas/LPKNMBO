import Hero from "@/components/sections/Hero";
import Why from "@/components/sections/Why";
import Benefits from "@/components/sections/Benefits";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import SignupSection from "@/components/sections/SignupSection";
import RecentLeads from "@/components/sections/RecentLeads";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Why />
      <div className="container mt-8">
        <Benefits />
      </div>
      <Testimonials />
      <CTA />
      <SignupSection /> {/* ← הטופס כאן, בגלילה למטה */}
      <div className="container pb-12">
        <RecentLeads />
        <p className="text-center text-xs text-gray-500 mt-10">
          © {new Date().getFullYear()} CV Builder
        </p>
      </div>
    </main>
  );
}
