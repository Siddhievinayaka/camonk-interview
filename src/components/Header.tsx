import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-indigo-600">
          CA Monk
        </h1>

        {/* Desktop Navigation */}
        <nav className="hidden min-[600px]:flex items-center gap-8 text-sm font-medium text-slate-600">
          {["Tools", "Practice", "Events", "Job Board", "Points"].map((item) => (
            <a
              key={item}
              href="#"
              className="relative hover:text-indigo-600 transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-indigo-600 hover:after:w-full after:transition-all"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* CTA */}
          <button className="hidden min-[400px]:inline-flex rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700 transition">
            Profile
          </button>

          {/* Mobile Menu Button */}
          <button
            className="min-[600px]:hidden inline-flex items-center justify-center rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-100 transition"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="min-[600px]:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md">
          <nav className="flex flex-col px-6 py-4 gap-4 text-sm font-medium text-slate-700">
            {["Tools", "Practice", "Events", "Job Board", "Points"].map((item) => (
              <a
                key={item}
                href="#"
                className="py-2 hover:text-indigo-600 transition"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}

            <button className="mt-2 rounded-lg bg-indigo-600 px-4 py-2 text-white font-semibold hover:bg-indigo-700 transition">
              Profile
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;