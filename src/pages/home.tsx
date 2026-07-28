import { QuoteHero } from "@/components/common/QuoteHero";
import { ArchiveStrip } from "@/components/common/ArchiveStrip";
import { BookMarked, Bell, Share2 } from "lucide-react";


const features = [
  {
    icon: BookMarked,
    title: "One quote, every day",
    description:
      "No feed to scroll. Just today's quote, the same for everyone, until midnight brings the next.",
  },
  {
    icon: Bell,
    title: "Comes back tomorrow",
    description:
      "Check in each morning and there's something new waiting — no account, no setup required.",
  },
  {
    icon: Share2,
    title: "Worth passing on",
    description:
      "Copy it, share it, or save it to your own list of quotes worth remembering.",
  },
];

export default function HomePage() {
  return (
    <>
      <main className="flex-1 bg-paper dark:bg-ink transition-colors">
        <QuoteHero />
        <ArchiveStrip />

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid sm:grid-cols-3 gap-10">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <div className="w-10 h-10 rounded-full bg-brass/15 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-brass" strokeWidth={2} />
                </div>
                <h3 className="text-sm font-semibold text-ink dark:text-paper mb-1.5">
                  {title}
                </h3>
                <p className="text-sm text-ink/60 dark:text-sage leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}