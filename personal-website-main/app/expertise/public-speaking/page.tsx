import type { Metadata } from "next";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/footer";
import { Box, PieChart } from "lucide-react";
import { BentoGrid, type BentoItem } from "@/components/ui/bento-grid";
import { FadingDots } from "@/components/ui/background-snippets";

export const metadata: Metadata = {
  title: "Public Speaking | Jackie Serviss",
  description: "Engaging audiences with actionable leadership and business scaling insights.",
};

export default function DataSciencePage() {
  const dataSkills: BentoItem[] = ["Keynote Speeches", "Team Scaling Topics", "Leadership Workshops", "Panel Discussions", "Corporate Events", "Podcast Features"].map((service) => ({
    title: service,
    description: `Delivering impactful stories and frameworks around ${service.toLowerCase()}.`,
    icon: <PieChart className="size-5 text-theme-accent" />,
    status: "Speaking",
    colSpan: 1,
  }));

  return (
    <div className="min-h-screen bg-[#f4f4f2] text-neutral-950 dark:bg-[#0a0a0a] dark:text-neutral-100">
      <Header currentPage="expertise" />

      <main className="pt-[88px]">
        {/* Page Header - Full Width Dotted Background */}
        <section className="relative border-b border-dashed border-neutral-300 dark:border-white/10 overflow-hidden bg-white/40 dark:bg-black/20">
          <FadingDots />
          <div className="mx-auto max-w-site px-6 py-20 relative z-10 flex flex-col md:flex-row items-start gap-6 md:gap-10">
            <div className="flex size-16 md:size-20 shrink-0 items-center justify-center rounded-full border border-dotted border-lime-200 bg-lime-50 text-slate-700 dark:border-lime-500/20 dark:bg-lime-500/10 dark:text-lime-200">
              <Box className="size-8 md:size-10" />
            </div>
            <div>
              <h1 className="font-display text-4xl font-black tracking-tight text-theme-dark dark:text-theme-light md:text-5xl">
                Public Speaking
              </h1>
              <p className="mt-4 text-lg font-medium text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed">
                Speaking on high-performance executive teams, coaching, and scaling business operations.
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="mx-auto max-w-site border-x border-dashed border-neutral-900/15 px-6 py-16 dark:border-white/10">
          <div className="space-y-12">
            <div>
              <h2 className="font-display text-2xl font-black text-theme-dark dark:text-theme-light">Skills & Tools</h2>
              <div className="mt-8">
                <BentoGrid items={dataSkills} className="md:grid-cols-2" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
