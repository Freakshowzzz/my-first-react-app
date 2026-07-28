const PAST_QUOTES = [
  { quote: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { quote: "What we think, we become.", author: "Buddha" },
  { quote: "Do the best you can until you know better.", author: "Maya Angelou" },
  { quote: "The unexamined life is not worth living.", author: "Socrates" },
];

export function ArchiveStrip() {
  return (
    <section className="bg-neutral-800 py-20">
      <div className="mx-auto  max-w-6xl px-6">

        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-zinc-500">
            From The Archive
          </p>

          <div className="mx-auto mt-4 h-px w-28 bg-zinc-300" />
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4">

          {PAST_QUOTES.map((item) => (
            <article

              className="group relative min-w-[300px] rounded-xl border border-zinc-200 bg-white p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <div className="mb-6 text-5xl text-zinc-200">
                ❝
              </div>

              <blockquote className="min-h-[110px] text-lg italic leading-relaxed text-zinc-800">
                {item.quote}
              </blockquote>

              <div className="my-6 h-px bg-zinc-200" />

              <p className="text-right text-sm italic text-zinc-500">
                — {item.author}
              </p>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}