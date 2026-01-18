interface HeroProps {
  onExploreClick?: () => void;
  onWriteClick?: () => void;
}

export default function Hero({ onExploreClick, onWriteClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white">

      {/* Decorative blobs */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="absolute top-32 -right-24 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6 py-28 text-center">

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          CA Monk <span className="text-indigo-600">Blog</span>
        </h1>

        <p className="mt-6 text-base md:text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
          Stay updated with the latest trends in finance, accounting,
          and career growth curated by industry professionals.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col min-[500px]:flex-row gap-4 justify-center">
          <button 
            onClick={onExploreClick}
            className="rounded-xl bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg hover:bg-indigo-700 transition"
          >
            Explore Articles
          </button>

          <button 
            onClick={onWriteClick}
            className="rounded-xl border border-slate-300 px-8 py-3 text-sm font-semibold text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition"
          >
            Write an Article
          </button>
        </div>


      </div>
    </section>
  );
}
