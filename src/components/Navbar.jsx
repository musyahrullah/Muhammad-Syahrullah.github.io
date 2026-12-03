import { useEffect, useState } from "react";

const NavIcon = ({ type }) => {
  const icons = {
    beranda: (
      <>
        <path d="M3 11.5 12 4l9 7.5" />
        <path d="M5.5 10v9h13v-9M9.5 19v-5h5v5" />
      </>
    ),
    tentang: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5.5 20c.7-4 2.8-6 6.5-6s5.8 2 6.5 6" />
      </>
    ),
    proyek: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M8 5V3h8v2M3 10h18" />
      </>
    ),
    sertifikat: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="m8.2 13-1.1 8 4.9-2.5 4.9 2.5-1.1-8" />
      </>
    ),
    kontak: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      {icons[type]}
    </svg>
  );
};

const Navbar = ({ onNavigate, currentPage }) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 80);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Beranda", href: "#beranda", page: "beranda", icon: "beranda" },
    { label: "Tentang", href: "#tentang", page: "tentang", icon: "tentang" },
    { label: "Proyek", href: "#proyek", page: "proyek", icon: "proyek" },
    {
      label: "Sertifikat",
      href: "#sertifikat",
      page: "sertifikat",
      icon: "sertifikat",
    },
    { label: "Kontak", href: "#kontak", page: "kontak", icon: "kontak" },
  ];

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 border-b border-white/10 transition-colors duration-300 md:inset-y-0 md:right-auto md:border-b-0 md:border-r ${
        menuOpen ? "h-auto" : "h-16"
      } md:h-auto md:w-28 ${
        hasScrolled
          ? "bg-zinc-950/95 shadow-lg shadow-black/10 backdrop-blur-xl md:shadow-none"
          : "bg-zinc-950/90 backdrop-blur-xl md:bg-transparent"
      }`}
    >
      {menuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Tutup navigasi"
        />
      )}
      <div className="relative z-50 flex h-16 items-center justify-between px-4 py-2 md:h-full md:flex-col md:justify-start md:px-3 md:py-4">
        <a
          href="#beranda"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("beranda");
          }}
          className="flex justify-center leading-none md:absolute md:inset-x-0 md:top-7"
          aria-label="Kembali ke beranda"
        >
          <span className="group inline-flex h-11 max-w-full items-baseline justify-center whitespace-nowrap select-none md:h-12">
            <span className="font-serif text-2xl font-semibold italic leading-none text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.25)] transition-transform duration-300 group-hover:scale-105 md:text-4xl">
              S
            </span>
            <span className="ml-0.5 font-serif text-sm font-medium italic tracking-[0.08em] text-zinc-200 drop-shadow-[0_1px_6px_rgba(255,255,255,0.12)] transition-colors duration-300 group-hover:text-violet-200 md:text-base">
              yahrul
            </span>
          </span>
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:bg-white/10 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
        >
          <span className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
          </span>
        </button>

        <ul
          className={`absolute left-0 right-0 top-full z-50 flex w-full flex-col gap-2 border-b border-white/10 bg-zinc-950/95 p-3 shadow-lg shadow-black/10 backdrop-blur-xl md:static md:my-auto md:w-full md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none ${
            menuOpen ? "flex" : "hidden"
          } md:flex`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen(false);
                  onNavigate(link.page);
                }}
                className={`flex h-12 w-full items-center rounded-xl transition md:h-16 md:flex-col md:justify-center md:gap-1.5 md:rounded-2xl md:px-1 md:py-2 md:text-[11px] ${
                  currentPage === link.page
                    ? "border border-violet-400/20 bg-violet-500/15 text-violet-300"
                    : "text-zinc-300 hover:bg-white/5 hover:text-white"
                } ${menuOpen ? "justify-start gap-3 px-4" : "justify-center"}`}
                title={link.label}
                aria-label={link.label}
                aria-current={currentPage === link.page ? "page" : undefined}
              >
                <NavIcon type={link.icon} />
                <span className={`${menuOpen ? "block" : "hidden"} md:block`}>
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
