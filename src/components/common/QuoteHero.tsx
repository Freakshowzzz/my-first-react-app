import { useState } from "react";
import { Shuffle, RotateCcw } from "lucide-react";

const QUOTES = [
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { quote: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { quote: "What we think, we become.", author: "Buddha" },
  { quote: "Do the best you can until you know better.", author: "Maya Angelou" },
  { quote: "The unexamined life is not worth living.", author: "Socrates" },
  { quote: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
  { quote: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { quote: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
  { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { quote: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { quote: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { quote: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { quote: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { quote: "If opportunity doesn't knock, build a door.", author: "Milton Berle" },
  { quote: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { quote: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { quote: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { quote: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { quote: "Happiness depends upon ourselves.", author: "Aristotle" },
  { quote: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle" },
  { quote: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche" },
  { quote: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { quote: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { quote: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { quote: "Fall seven times and stand up eight.", author: "Japanese Proverb" },
  { quote: "Doubt kills more dreams than failure ever will.", author: "Suzy Kassem" },
  { quote: "Small deeds done are better than great deeds planned.", author: "Peter Marshall" },
  { quote: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { quote: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { quote: "Great things never come from comfort zones.", author: "Unknown" },
  { quote: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { quote: "Patience is bitter, but its fruit is sweet.", author: "Aristotle" },
  { quote: "The best revenge is massive success.", author: "Frank Sinatra" },
  { quote: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { quote: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
  { quote: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { quote: "Wherever you go, go with all your heart.", author: "Confucius" },
  { quote: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
  { quote: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { quote: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { quote: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { quote: "Be so good they can't ignore you.", author: "Steve Martin" },
  { quote: "Never let the fear of striking out keep you from playing the game.", author: "Babe Ruth" },
  { quote: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { quote: "Well done is better than well said.", author: "Benjamin Franklin" },
  { quote: "Don't count the days, make the days count.", author: "Muhammad Ali" },
  { quote: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { quote: "Every accomplishment starts with the decision to try.", author: "John F. Kennedy" },
  { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { quote: "Success is getting what you want. Happiness is wanting what you get.", author: "Dale Carnegie" },
  { quote: "Learn as if you will live forever, live like you will die tomorrow.", author: "Mahatma Gandhi" },
  { quote: "Nothing will work unless you do.", author: "Maya Angelou" },
  { quote: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
  { quote: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
  { quote: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { quote: "Make each day your masterpiece.", author: "John Wooden" },
];

function getDayIndex() {
  const start = new Date(2024, 0, 1).getTime();
  const today = new Date();
  const midnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  ).getTime();

  const daysSince = Math.floor((midnight - start) / 86400000);

  return daysSince % QUOTES.length;
}

function getTodayLabel() {
  return new Date()
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .toUpperCase();
}

export function QuoteHero() {
  const todayIndex = getDayIndex();
  const [activeIndex, setActiveIndex] = useState(todayIndex);

  const quote = QUOTES[activeIndex];
  const isToday = activeIndex === todayIndex;

  const shuffle = () => {
    let next = Math.floor(Math.random() * QUOTES.length);

    if (next === activeIndex) {
      next = (next + 1) % QUOTES.length;
    }

    setActiveIndex(next);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-zinc-100 via-white to-zinc-200 px-6 py-24">
      {/* Decorative Quotes */}
      <div className="pointer-events-none absolute left-2 top-6 text-[110px] text-black/5 md:left-4 md:top-4 md:text-[160px] lg:left-6 lg:top-0 lg:text-[220px]">
        ❝
      </div>

      <div className="pointer-events-none absolute bottom-2 right-2 text-[110px] text-black/5 md:bottom-4 md:right-4 md:text-[160px] lg:bottom-0 lg:right-8 lg:text-[220px]">
        ❞
      </div>

      <div className="mx-auto max-w-3xl">

        <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.4em] text-zinc-500">
          {isToday ? "Today's Quote" : "Browsing Quotes"}
        </p>

        <div className="relative transition-all duration-300 hover:-translate-y-1">

          {isToday && (
            <div className="absolute -right-5 -top-5 rotate-6 rounded border-2 border-red-500 bg-white px-4 py-2 shadow-md">
              <p className="text-[10px] font-bold tracking-[0.25em] text-red-500">
                {getTodayLabel()}
              </p>
            </div>
          )}

          <div className="rounded-xl border border-zinc-200 bg-white px-10 py-16 shadow-2xl">

            <div className="mb-10 flex justify-center">
              <div className="h-px w-24 bg-zinc-300" />
            </div>

            <blockquote className="text-center font-serif text-3xl italic leading-relaxed text-zinc-800 sm:text-5xl">
              "{quote.quote}"
            </blockquote>

            <div className="my-10 flex justify-center">
              <div className="h-px w-40 bg-zinc-300" />
            </div>

            <p className="text-right text-lg italic text-zinc-600">
              — {quote.author}
            </p>
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-4">

          <button
            onClick={shuffle}
            className="flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium shadow transition hover:-translate-y-0.5 hover:bg-zinc-100"
          >
            <Shuffle size={16} />
            Shuffle
          </button>

          {!isToday && (
            <button
              onClick={() => setActiveIndex(todayIndex)}
              className="flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white shadow transition hover:bg-zinc-800"
            >
              <RotateCcw size={16} />
              Back to Today
            </button>
          )}

        </div>
      </div>
    </section>
  );
}