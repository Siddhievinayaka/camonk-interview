export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0b0b10] to-[#050509] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">

        {/* Top Section */}
        <div className="grid gap-12 text-center md:grid-cols-4 md:text-left">

          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                C
              </div>
              <span className="text-white text-lg font-semibold tracking-tight">
                CA MONK
              </span>
            </div>

            <p className="text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Empowering the next generation of financial leaders with tools,
              community, and knowledge.
            </p>
          </div>

          {/* Links */}
          <FooterColumn
            title="Resources"
            links={["Blog", "Webinars", "Case Studies"]}
          />

          <FooterColumn
            title="Platform"
            links={["Job Board", "Practice Tests", "Mentorship"]}
          />

          <FooterColumn
            title="Connect"
            links={["LinkedIn", "Twitter", "Instagram"]}
          />
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-slate-800" />

        {/* Bottom Bar */}
        <div className="flex flex-row items-center gap-4 text-xs text-slate-500 sm:flex-col sm:justify-between">
          <span className="text-center sm:text-left">
            © 2024 CA Monk. All rights reserved.
          </span>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* -------- Helper Component -------- */

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div className="space-y-4">
      <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300">
        {title}
      </h4>
      <ul className="space-y-3 text-sm">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="hover:text-white transition">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
