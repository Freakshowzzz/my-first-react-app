import { useEffect, useState } from "react";
import { Quote as QuoteIcon, RefreshCw } from "lucide-react";

interface Quote {
  quote: string;
  author: string;
}

const FALLBACK_QUOTES: Quote[] = [
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
];

function getTodaySeed() {
  return new Date().toISOString().slice(0, 10).replace(/-/g, "");
}

async function fetchQuote(seed: string): Promise<Quote> {
  const params = new URLSearchParams({ order: "random", seed, limit: "1" });
  const res = await fetch(
    `https://quotesapi.prayushadhikari.com.np/api/quotes?${params}`
  );
  if (!res.ok) throw new Error("Failed to fetch quote");
  const { data } = await res.json();
  const item = data[0];
  return { quote: item.quote, author: item.author };
}

export function QuoteOfTheDay() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadQuote = (seed: string) => {
    setLoading(true);
    setError(false);
    fetchQuote(seed)
      .then(setQuote)
      .catch(() => {
        setError(true);
        setQuote(
          FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)]
        );
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadQuote(getTodaySeed());
  }, []);

  return (
    <section className="max-w-2xl mx-auto px-4 py-10">
      <div className="relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <QuoteIcon
          className="absolute -top-4 -left-2 text-gray-100"
          size={64}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-4">
            Quote of the Day
          </p>

          {loading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-5 bg-gray-100 rounded w-full" />
              <div className="h-5 bg-gray-100 rounded w-3/4" />
              <div className="h-4 bg-gray-100 rounded w-1/3 mt-4" />
            </div>
          ) : (
            <>
              <blockquote className="text-xl sm:text-2xl font-medium text-gray-900 leading-snug">
                “{quote?.quote}”
              </blockquote>
              <p className="mt-4 text-sm font-medium text-gray-500">
                — {quote?.author}
              </p>
              {error && (
                <p className="mt-3 text-xs text-amber-600">
                  Couldn't reach the quote service — showing a saved quote instead.
                </p>
              )}
            </>
          )}

          <button
            type="button"
            onClick={() => loadQuote(getTodaySeed())}
            disabled={loading}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>
    </section>
  );
}