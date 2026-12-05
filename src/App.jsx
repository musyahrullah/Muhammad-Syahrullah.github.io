import { useEffect, useRef, useState } from "react";
import Image, { listProyek, listTools } from "./data";
import Navbar from "./components/Navbar";

const pageNames = ["beranda", "tentang", "proyek", "sertifikat", "kontak"];

const getCurrentPage = () => {
  const page = window.location.hash.replace(/^#\/?/, "");
  return pageNames.includes(page) ? page : "beranda";
};

const skillGroups = [
  {
    title: "Web Development",
    level: "Dasar",
    levelValue: 1,
    tools: ["Javascript", "React JS", "Tailwind CSS", "PHP", "Laravel"],
  },
  {
    title: "Desain, UI/UX & Video",
    level: "Menengah",
    levelValue: 2,
    tools: ["Canva", "Figma", "Adobe Premiere Pro", "CapCut"],
  },
];

const BASE_URL = import.meta.env.BASE_URL;

const certificateGroups = [
  {
    id: "kompetensi",
    title: "Sertifikat Kompetensi",
    certificates: [
      {
        src: `${BASE_URL}assets/sertifikat1.jpg`,
        title: "Junior Network Administrator",
      },
      {
        src: `${BASE_URL}assets/sertifikat2.jpg`,
        title: "Teknisi Komputer Muda",
      },
    ],
  },
  {
    id: "lainnya",
    title: "Sertifikat Lainnya",
    certificates: [],
  },
];

const ContactIcon = ({ type }) => {
  const paths = {
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    website: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </>
    ),
    github: (
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.08 3.36 1.55.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.64 10.64 0 0 1 5.57 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.76.53A11.1 11.1 0 0 0 12 .9Z" />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={type === "github" ? "currentColor" : "none"}
      stroke={type === "github" ? "none" : "currentColor"}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-violet-400"
    >
      {paths[type]}
    </svg>
  );
};

function ProjectImageCarousel({ proyek }) {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToImage = (index) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.scrollTo({
      left: carousel.clientWidth * index,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <div className="p-3">
      <div
        ref={carouselRef}
        className="project-carousel flex overflow-x-auto rounded-2xl snap-x snap-mandatory"
        onScroll={(event) => {
          const carousel = event.currentTarget;
          setActiveIndex(
            Math.round(carousel.scrollLeft / carousel.clientWidth),
          );
        }}
      >
        {proyek.gambar.map((gambar, index) => (
          <div key={gambar} className="w-full shrink-0 snap-center">
            <img
              src={gambar}
              alt={`${proyek.nama} - foto ${index + 1}`}
              className="aspect-video w-full rounded-2xl bg-black/20 object-contain"
            />
          </div>
        ))}
      </div>
      {proyek.gambar.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Gambar sebelumnya"
            onClick={() => scrollToImage(Math.max(activeIndex - 1, 0))}
            disabled={activeIndex === 0}
            className="rounded-full border border-white/10 px-3 py-1 text-zinc-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            &larr;
          </button>
          <div className="flex items-center gap-2">
            {proyek.gambar.map((gambar, index) => (
              <button
                key={gambar}
                type="button"
                aria-label={`Lihat gambar ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                onClick={() => scrollToImage(index)}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-5 bg-violet-400"
                    : "w-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Gambar berikutnya"
            onClick={() =>
              scrollToImage(Math.min(activeIndex + 1, proyek.gambar.length - 1))
            }
            disabled={activeIndex === proyek.gambar.length - 1}
            className="rounded-full border border-white/10 px-3 py-1 text-zinc-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            &rarr;
          </button>
        </div>
      )}
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage);
  const [activeCertificateTab, setActiveCertificateTab] = useState(
    certificateGroups[0].id,
  );
  const activeCertificateGroup = certificateGroups.find(
    (group) => group.id === activeCertificateTab,
  );

  useEffect(() => {
    const handleHistoryNavigation = () => {
      setCurrentPage(getCurrentPage());
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", handleHistoryNavigation);
    return () =>
      window.removeEventListener("popstate", handleHistoryNavigation);
  }, []);

  const navigate = (page) => {
    if (!pageNames.includes(page) || page === currentPage) return;

    window.history.pushState(null, "", `#/${page}`);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Navbar onNavigate={navigate} currentPage={currentPage} />
      <main className="overflow-hidden pt-16 transition-[padding] duration-300 md:pl-[var(--sidebar-width,7rem)] md:pt-0">
        <div key={currentPage} className="page-slide-in">
          {currentPage === "beranda" && (
            <section id="beranda" className="relative min-h-screen pt-28">
              <div className="hero-glow absolute right-[-8rem] top-20 h-72 w-72 rounded-full bg-violet-600/20 blur-[100px]" />

              <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-6xl items-center gap-12 px-5 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="relative z-10">
                  <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(196,181,253,0.8)]"
                    />
                    Halo, Salam Kenal
                  </p>
                  <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                    <span className="block text-zinc-200">Saya,</span>
                    <span className="mt-2 block bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text pb-2 text-transparent">
                      Muhammad Syahrullah
                    </span>
                  </h1>
                  <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
                    Mempunyai ketertarikan dalam bidang Programming dan
                    Designer, terutama pada pembuatan Website dan Desain seperti
                    Sistem Informasi, Pamflet serta Banner. Ketertarikan ini
                    sudah berlangsung dalam beberapa tahun.
                  </p>
                  <div className="mt-9 flex flex-wrap gap-4">
                    <a
                      href={`${import.meta.env.BASE_URL}assets/CV-Muhammad Syahrullah.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
                    >
                      Baca CV
                    </a>
                  </div>
                </div>

                <div className="relative mx-auto w-full max-w-md">
                  <div className="absolute -inset-5 rotate-6 rounded-[2.5rem] border border-violet-400/20" />
                  <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/70 p-3 shadow-2xl shadow-violet-950/40">
                    <img
                      src={Image.HeroImage}
                      alt="Muhammad Syahrullah"
                      className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}

          {currentPage === "tentang" && (
            <>
              <section id="tentang" className="min-h-screen py-24 sm:py-32">
                <div className="mx-auto max-w-6xl px-5">
                  <header className="mb-10">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                      Profil
                    </p>
                    <h2 className="text-4xl font-bold sm:text-5xl">
                      Tentang saya
                    </h2>
                    <div className="mt-4 h-1 w-14 rounded-full bg-violet-400" />
                  </header>

                  <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <article className="rounded-3xl border border-white/8 bg-white/[0.035] p-7 sm:p-9">
                      <h3 className="text-xl font-bold text-violet-300">
                        Web Developer & Digital Designer
                      </h3>
                      <p className="mt-4 leading-8 text-zinc-300">
                        Hi, perkenalkan saya{" "}
                        <strong className="text-white">
                          Muhammad Syahrullah
                        </strong>
                        . Saya tertarik pada programming dan desain, terutama
                        pengembangan website serta desain poster, pamflet, dan
                        banner. Saya senang memadukan tampilan yang menarik
                        dengan pengalaman digital yang mudah digunakan.
                      </p>
                      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {[
                          { value: "26", label: "Umur" },
                          {
                            value: "muhammadsyahrullah12@gmail.com",
                            label: "Email",
                            href: "mailto:muhammadsyahrullah12@gmail.com",
                          },
                          { value: "Surabaya", label: "Domisili" },
                          {
                            value: "musyahrullah.github.io",
                            label: "Website",
                            href: "https://musyahrullah.github.io",
                          },
                        ].map(({ value, label, href }) => (
                          <div
                            key={label}
                            className="flex min-h-20 min-w-0 flex-col justify-center border-l-2 border-violet-500 pl-4"
                          >
                            <span className="mb-1 block text-sm text-zinc-500">
                              {label}
                            </span>
                            {href ? (
                              <a
                                href={href}
                                target={
                                  label === "Website" ? "_blank" : undefined
                                }
                                rel={
                                  label === "Website" ? "noreferrer" : undefined
                                }
                                className="block min-w-0 max-w-full break-all text-xs font-semibold leading-5 text-violet-300 transition hover:text-violet-200 [overflow-wrap:anywhere] xl:whitespace-nowrap"
                              >
                                {value}
                              </a>
                            ) : (
                              <strong className="block text-xl font-semibold">
                                {value}
                              </strong>
                            )}
                          </div>
                        ))}
                      </div>
                    </article>

                    <article className="rounded-3xl border border-white/8 bg-white/[0.035] p-7 sm:p-9">
                      <h3 className="text-xl font-bold">Keahlian</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-400">
                        Bidang dan teknologi yang saya gunakan dalam berbagai
                        proyek.
                      </p>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {skillGroups.map((group) => (
                          <section
                            key={group.title}
                            aria-label={group.title}
                            className="min-w-0 rounded-2xl border border-white/8 bg-zinc-950/35 p-3 sm:p-4"
                          >
                            <h4 className="text-xs font-semibold leading-5 text-zinc-100">
                              {group.title}
                            </h4>

                            <div className="mt-3 space-y-2">
                              {group.tools.map((tool) => {
                                const toolImage = listTools.find(
                                  (item) => item.nama === tool,
                                )?.gambar;

                                return (
                                  <div
                                    key={tool}
                                    className="rounded-xl border border-white/5 bg-white/[0.025] px-2.5 py-2"
                                  >
                                    <div className="flex items-center gap-2">
                                      {toolImage ? (
                                        <img
                                          src={toolImage}
                                          alt=""
                                          className="h-4 w-4 shrink-0 object-contain"
                                        />
                                      ) : (
                                        <span
                                          aria-hidden="true"
                                          className="grid h-4 w-4 shrink-0 place-items-center rounded bg-violet-500/20 text-[9px] font-bold text-violet-200"
                                        >
                                          {tool === "PHP" ? "P" : tool[0]}
                                        </span>
                                      )}
                                      <span className="text-xs font-medium text-zinc-300">
                                        {tool}
                                      </span>
                                    </div>
                                    <div className="mt-1.5 flex items-center justify-between gap-2">
                                      <div
                                        className="grid w-16 grid-cols-3 gap-1"
                                        role="meter"
                                        aria-label={`Tingkat keahlian ${tool}`}
                                        aria-valuemin="1"
                                        aria-valuemax="3"
                                        aria-valuenow={group.levelValue}
                                        aria-valuetext={group.level}
                                      >
                                        {[1, 2, 3].map((level) => (
                                          <span
                                            key={level}
                                            className={`h-1 rounded-full ${
                                              level <= group.levelValue
                                                ? "bg-violet-400"
                                                : "bg-zinc-800"
                                            }`}
                                          />
                                        ))}
                                      </div>
                                      <span className="text-[10px] font-medium text-violet-300">
                                        {group.level}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </section>
                        ))}
                      </div>
                    </article>
                  </div>

                  <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
                    <section aria-labelledby="journey-title">
                      <h3
                        id="journey-title"
                        className="mb-5 text-2xl font-bold"
                      >
                        Pendidikan
                      </h3>
                      <div className="relative rounded-3xl border border-white/8 bg-white/[0.035] p-6 sm:p-8">
                        <div className="absolute bottom-8 left-[2.05rem] top-8 w-px bg-violet-400/40 sm:left-[2.55rem]" />
                        <div className="space-y-7">
                          {[
                            {
                              jenjang: "S1",
                              tahun: "2025 – Sekarang",
                              institusi: "UPN Veteran Jawa Timur",
                            },
                            {
                              jenjang: "D3",
                              tahun: "2021 – 2024",
                              institusi: "Politeknik Negeri Banjarmasin",
                            },
                            {
                              jenjang: "SMA",
                              tahun: "2016 – 2019",
                              institusi: "SMA IT Al Madaniyah Samuda",
                            },
                          ].map((pendidikan) => (
                            <article
                              key={pendidikan.jenjang}
                              className="relative pl-8 sm:pl-10"
                            >
                              <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-violet-400 ring-4 ring-zinc-900" />
                              <p className="text-xs font-medium text-violet-300">
                                {pendidikan.jenjang} · {pendidikan.tahun}
                              </p>
                              <h4 className="mt-2 font-semibold">
                                {pendidikan.institusi}
                              </h4>
                            </article>
                          ))}
                        </div>
                      </div>
                    </section>

                    <section aria-labelledby="work-experience-title">
                      <h3
                        id="work-experience-title"
                        className="mb-5 text-2xl font-bold"
                      >
                        Pengalaman
                      </h3>
                      <div className="relative rounded-3xl border border-white/8 bg-white/[0.035] p-6 sm:p-8">
                        <div className="absolute bottom-8 left-[2.05rem] top-8 w-px bg-violet-400/40 sm:left-[2.55rem]" />
                        <div className="space-y-7">
                          {[
                            {
                              periode: "September – Desember 2026",
                              tempat: "Dinas Kesehatan Provinsi Jawa Timur",
                              posisi: "Programmer sub-bidang PPA",
                              deskripsi:
                                "Merancang dan membangun Sistem Manajemen PKL Dinas Kesehatan Jawa Timur",
                            },
                            {
                              periode: "September 2023 – Januari 2024",
                              tempat: "Dinas Kominfo Kabupaten Kediri",
                              posisi: "Bidang Aptika",
                              deskripsi:
                                "Merancang Sistem Informasi Pencatatan Aktivitas Ruang Server.",
                            },
                          ].map((pengalaman) => (
                            <article
                              key={`${pengalaman.periode}-${pengalaman.posisi}`}
                              className="relative pl-8 sm:pl-10"
                            >
                              <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-violet-400 ring-4 ring-zinc-900" />
                              <p className="text-xs font-medium text-violet-300">
                                {pengalaman.periode}
                              </p>
                              <p className="mt-2 font-semibold">
                                {pengalaman.tempat}
                              </p>
                              <h4 className="mt-1 text-sm text-zinc-400">
                                {pengalaman.posisi}
                              </h4>
                              <p className="mt-2 text-sm leading-6 text-zinc-400">
                                {pengalaman.deskripsi}
                              </p>
                            </article>
                          ))}
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </section>
            </>
          )}

          {currentPage === "proyek" && (
            <section id="proyek" className="min-h-screen py-24 sm:py-32">
              <div className="mx-auto max-w-6xl px-5">
                <div className="mb-12">
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                    Portfolio
                  </p>
                  <h2 className="text-4xl font-bold sm:text-5xl">
                    Proyek Saya
                  </h2>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {listProyek.map((proyek) => (
                    <article
                      key={proyek.id}
                      className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.035]"
                    >
                      <ProjectImageCarousel proyek={proyek} />
                      <div className="p-6 sm:p-7">
                        <h3 className="text-xl font-bold">{proyek.nama}</h3>
                        <p className="mt-3 leading-7 text-zinc-400">
                          {proyek.desk}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {proyek.tools?.filter(Boolean).map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-white/8 bg-white/5 px-3 py-1.5 text-xs text-zinc-300"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {currentPage === "sertifikat" && (
            <section
              id="sertifikat"
              className="flex min-h-screen items-center py-24 sm:py-32"
            >
              <div className="mx-auto w-full max-w-6xl px-5">
                <div className="mb-12">
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                    Pencapaian
                  </p>
                  <h2 className="text-4xl font-bold sm:text-5xl">Sertifikat</h2>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-4 shadow-xl shadow-black/10 sm:p-6">
                  <div
                    role="tablist"
                    aria-label="Kategori sertifikat"
                    className="flex flex-wrap border-b border-white/10"
                  >
                    {certificateGroups.map((group) => (
                      <button
                        key={group.id}
                        id={`certificate-tab-${group.id}`}
                        type="button"
                        role="tab"
                        aria-selected={activeCertificateTab === group.id}
                        aria-controls={`certificate-panel-${group.id}`}
                        onClick={() => setActiveCertificateTab(group.id)}
                        className={`relative -mb-px shrink-0 border px-5 py-3 text-sm font-semibold transition ${
                          activeCertificateTab === group.id
                            ? "rounded-t-md border-white/10 border-b-zinc-900 bg-zinc-900 text-violet-300"
                            : "border-transparent text-zinc-400 hover:text-white"
                        }`}
                      >
                        {group.title}
                      </button>
                    ))}
                  </div>

                  <section
                    id={`certificate-panel-${activeCertificateGroup.id}`}
                    role="tabpanel"
                    aria-labelledby={`certificate-tab-${activeCertificateGroup.id}`}
                    tabIndex={0}
                    className="pt-6"
                  >
                    {activeCertificateGroup.certificates.length > 0 ? (
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {activeCertificateGroup.certificates.map(
                          (certificate) => (
                            <a
                              key={certificate.src}
                              href={certificate.src}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Buka ${certificate.title} ukuran penuh`}
                              className="group block overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1"
                            >
                              <img
                                src={certificate.src}
                                alt={certificate.title}
                                className="aspect-square w-full rounded-xl border border-white/10 bg-zinc-950/30 p-2 object-contain transition duration-300 group-hover:border-violet-400/40"
                              />
                            </a>
                          ),
                        )}
                      </div>
                    ) : (
                      <p className="rounded-2xl border border-dashed border-white/10 bg-white/[0.025] px-5 py-6 text-sm text-zinc-400">
                        Belum ada sertifikat lainnya.
                      </p>
                    )}
                  </section>
                </div>
              </div>
            </section>
          )}

          {currentPage === "kontak" && (
            <section id="kontak" className="min-h-screen py-24 sm:py-32">
              <div className="mx-auto max-w-6xl px-5">
                <header>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                    Kontak
                  </p>
                  <h2 className="text-4xl font-bold sm:text-5xl">
                    Mari terhubung
                  </h2>
                </header>

                <div className="mt-12 text-center sm:mt-16">
                  <h3 className="text-2xl font-bold">
                    Ada yang ingin ditanyakan?
                  </h3>
                  <p className="mx-auto mt-4 max-w-xl leading-7 text-zinc-400">
                    Saya siap membantu dan terbuka untuk berdiskusi tentang
                    proyek atau kolaborasi.
                  </p>

                  <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-3">
                    {[
                      {
                        type: "email",
                        title: "Email",
                        href: "mailto:muhammadsyahrullah12@gmail.com",
                        label: "muhammadsyahrullah12@gmail.com",
                      },
                      {
                        type: "website",
                        title: "Website",
                        href: "https://musyahrullah.github.io/Muhammad-Syahrullah.github.io",
                        label: "musyahrullah.github.io",
                      },
                      {
                        type: "github",
                        title: "Github",
                        href: "https://github.com/musyahrullah",
                        label: "github.com/musyahrullah",
                      },
                    ].map((contact) => (
                      <article
                        key={contact.type}
                        className="group rounded-2xl border border-white/8 bg-white/[0.035] p-6 text-center transition hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-500/[0.06]"
                      >
                        <ContactIcon type={contact.type} />
                        <h4 className="mt-4 text-lg font-bold">
                          {contact.title}
                        </h4>
                        <a
                          href={contact.href}
                          target={
                            contact.type === "email" ? undefined : "_blank"
                          }
                          rel={
                            contact.type === "email" ? undefined : "noreferrer"
                          }
                          className="mt-4 inline-block break-all text-sm text-violet-300 transition hover:text-violet-200 sm:text-base"
                        >
                          {contact.label}
                        </a>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

export default App;
