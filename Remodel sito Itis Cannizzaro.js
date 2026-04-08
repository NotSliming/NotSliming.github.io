import React, { useState, useEffect } from "react";

export default function CannizzaroRhoRedesignDemo() {
  const heroSlides = [
    {
      title: "Laboratori e innovazione",
      subtitle: "Spazi moderni per una didattica concreta",
      image:
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Studenti, progetti, futuro",
      subtitle: "Un istituto tecnico con percorsi orientati al mondo reale",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
    },
    {
      title: "Orientamento e crescita",
      subtitle: "Informazioni chiare per famiglie e nuovi iscritti",
      image:
        "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80",
    },
  ];

  const news = [
    {
      id: "open-day",
      title: "Open Day e orientamento 2026/27",
      date: "Aggiornamento aprile 2026",
      text: "Scopri gli indirizzi tecnici, i laboratori e i progetti che accompagnano gli studenti verso il mondo universitario e del lavoro.",
      fullText:
        "In questa pagina demo, l'Open Day viene presentato con una struttura più leggibile: date ben visibili, sezioni per famiglie, indirizzi di studio sintetizzati e un accesso rapido alle informazioni pratiche. L'obiettivo è evitare pagine troppo dense e aiutare gli utenti a capire subito cosa fare.",
    },
    {
      id: "next-generation-lab",
      title: "Next Generation Lab",
      date: "Laboratori innovativi",
      text: "Spazi pensati per chimica, informatica, elettronica e automazione, con un approccio pratico e orientato alle competenze.",
      fullText:
        "Questa sezione approfondisce il valore dei laboratori nella proposta dell'istituto. In un redesign realistico, qui potrebbero esserci gallery, descrizioni dei macchinari, video, progetti svolti dagli studenti e collegamenti ai percorsi di studio correlati.",
    },
    {
      id: "circolari-avvisi",
      title: "Circolari e avvisi",
      date: "Area famiglie e studenti",
      text: "Un accesso più chiaro e veloce alle comunicazioni, al calendario scolastico e ai servizi essenziali dell’istituto.",
      fullText:
        "La pagina dedicata a circolari e avvisi dovrebbe privilegiare filtri rapidi, ricerca efficace e categorie leggibili. Qui la demo mostra come potrebbe apparire una pagina interna ordinata, con meno rumore visivo e più chiarezza informativa.",
    },
  ];

  const courses = [
    {
      id: "chimica-materiali-biotecnologie",
      name: "Chimica, materiali e biotecnologie",
      description:
        "Percorso pensato per chi è interessato a processi chimici, laboratori, sostenibilità e applicazioni scientifiche.",
    },
    {
      id: "informatica-telecomunicazioni",
      name: "Informatica e telecomunicazioni",
      description:
        "Un indirizzo focalizzato su programmazione, reti, sistemi e competenze digitali spendibili in diversi contesti.",
    },
    {
      id: "elettronica-elettrotecnica",
      name: "Elettronica ed elettrotecnica",
      description:
        "Approccio tecnico-pratico con attenzione ad automazione, impianti, circuiti e tecnologie applicate.",
    },
    {
      id: "meccanica-meccatronica-energia",
      name: "Meccanica, meccatronica ed energia",
      description:
        "Percorso orientato a progettazione, sistemi meccanici, energia e applicazioni industriali.",
    },
  ];

  const quickLinks = [
    "Iscrizioni",
    "Circolari",
    "Orario lezioni",
    "Contatti segreteria",
    "Pago in Rete",
    "Amministrazione trasparente",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [page, setPage] = useState({ type: "home" });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const goHome = () => {
    setPage({ type: "home" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openNewsPage = (newsItem) => {
    setPage({ type: "news", item: newsItem });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCoursePage = (course) => {
    setPage({ type: "course", item: course });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Header = () => (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button onClick={goHome} className="flex items-center gap-3 text-left">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 ring-1 ring-cyan-300/20">
            <span className="text-lg font-bold text-cyan-300">SC</span>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Demo redesign</p>
            <h1 className="text-lg font-semibold">Istituto Tecnico Tecnologico Cannizzaro · Rho</h1>
          </div>
        </button>

        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <button onClick={goHome} className="transition hover:text-white">Home</button>
          <button onClick={() => document.getElementById("offerta")?.scrollIntoView({ behavior: "smooth" })} className="transition hover:text-white">Offerta formativa</button>
          <button onClick={() => document.getElementById("news")?.scrollIntoView({ behavior: "smooth" })} className="transition hover:text-white">Novità</button>
          <button onClick={() => document.getElementById("servizi")?.scrollIntoView({ behavior: "smooth" })} className="transition hover:text-white">Servizi</button>
          <button onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })} className="transition hover:text-white">Contatti</button>
        </nav>
      </div>
    </header>
  );

  const Footer = () => (
    <footer id="contatti" className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <h4 className="text-lg font-semibold">Contatti</h4>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Via Raffaello Sanzio 2, 20017 Rho (MI)
            <br />
            Tel. 02 9303576
            <br />
            Email: mitf13000q@istruzione.it
            <br />
            PEC: mitf13000q@pec.istruzione.it
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold">Nota</h4>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Questo prototipo è una reinterpretazione grafica non ufficiale, utile come esercizio di redesign UI/UX.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold">Obiettivo</h4>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Rendere il sito più realistico, attuale e vicino agli standard visivi dei portali educativi moderni.
          </p>
        </div>
      </div>
    </footer>
  );

  if (page.type === "news") {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Header />
        <main className="mx-auto max-w-4xl px-6 py-16">
          <button
            onClick={goHome}
            className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
          >
            ← Torna alla home
          </button>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Pagina interna demo</p>
          <h2 className="mt-4 text-4xl font-bold">{page.item.title}</h2>
          <p className="mt-3 text-slate-400">{page.item.date}</p>
          <img
            src={heroSlides[(currentSlide + 1) % heroSlides.length].image}
            alt={page.item.title}
            className="mt-8 h-80 w-full rounded-3xl object-cover"
          />
          <p className="mt-8 text-lg leading-8 text-slate-300">{page.item.fullText}</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (page.type === "course") {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Header />
        <main className="mx-auto max-w-4xl px-6 py-16">
          <button
            onClick={goHome}
            className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
          >
            ← Torna alla home
          </button>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Indirizzo di studio</p>
          <h2 className="mt-4 text-4xl font-bold">{page.item.name}</h2>
          <p className="mt-8 text-lg leading-8 text-slate-300">{page.item.description}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold">Cosa trovi</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Materie caratterizzanti, attività di laboratorio, competenze sviluppate e collegamenti con il mondo del lavoro e dell'università.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold">Per chi è adatto</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Per studenti che vogliono un percorso tecnico concreto, con forte componente pratica e una visione applicata delle discipline.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_30%)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div>
                <div className="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1 text-sm text-cyan-200">
                  Scuola, innovazione, orientamento
                </div>
                <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
                  Un sito scolastico più moderno, credibile e facile da usare.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  Questa è una proposta demo ispirata alla struttura reale del portale, con carosello visuale, sezioni più leggibili e collegamenti a pagine interne.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    onClick={() => document.getElementById("news")?.scrollIntoView({ behavior: "smooth" })}
                    className="rounded-2xl bg-cyan-400 px-6 py-3 font-medium text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02]"
                  >
                    Esplora la demo
                  </button>
                  <button
                    onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })}
                    className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
                  >
                    Vai ai contatti
                  </button>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-950/30 backdrop-blur">
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <img
                    src={heroSlides[currentSlide].image}
                    alt={heroSlides[currentSlide].title}
                    className="h-[340px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Carosello</p>
                    <h3 className="mt-2 text-2xl font-semibold">{heroSlides[currentSlide].title}</h3>
                    <p className="mt-2 text-sm text-slate-200">{heroSlides[currentSlide].subtitle}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="flex gap-2">
                    {heroSlides.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-3 w-3 rounded-full transition ${
                          currentSlide === index ? "bg-cyan-300" : "bg-white/25"
                        }`}
                        aria-label={`Vai alla slide ${index + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)}
                      className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2 text-sm hover:bg-white/10"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setCurrentSlide((currentSlide + 1) % heroSlides.length)}
                      className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2 text-sm hover:bg-white/10"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8">
          <div className="overflow-x-auto pb-4">
            <div className="flex min-w-max gap-4">
              {heroSlides.concat(heroSlides.slice(0, 2)).map((slide, index) => (
                <div key={`${slide.title}-${index}`} className="w-[320px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                  <img src={slide.image} alt={slide.title} className="h-44 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{slide.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">{slide.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="offerta" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Offerta formativa</p>
              <h3 className="mt-3 text-3xl font-bold md:text-4xl">Indirizzi di studio in primo piano</h3>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Una sezione progettata per far capire subito cosa si studia, a chi è adatto ogni percorso e quali sbocchi può offrire.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {courses.map((course) => (
              <div key={course.id} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/[0.07]">
                <div className="mb-4 h-12 w-12 rounded-2xl bg-cyan-400/10" />
                <h4 className="text-lg font-semibold leading-7">{course.name}</h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">{course.description}</p>
                <button
                  onClick={() => openCoursePage(course)}
                  className="mt-5 rounded-2xl border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5"
                >
                  Apri pagina
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="news" className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="mb-10">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Novità</p>
              <h3 className="mt-3 text-3xl font-bold md:text-4xl">News e avvisi con una gerarchia più pulita</h3>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {news.map((item) => (
                <article key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                  <p className="text-sm text-cyan-300">{item.date}</p>
                  <h4 className="mt-3 text-xl font-semibold">{item.title}</h4>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{item.text}</p>
                  <button
                    onClick={() => openNewsPage(item)}
                    className="mt-6 rounded-2xl border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5"
                  >
                    Leggi di più
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="servizi" className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Servizi</p>
              <h3 className="mt-3 text-3xl font-bold md:text-4xl">Pensato per chi cerca informazioni in pochi secondi</h3>
              <p className="mt-5 text-base leading-8 text-slate-400">
                Famiglie, studenti e docenti spesso arrivano sul sito per fare una sola cosa: trovare un’informazione precisa. In questa proposta, i servizi centrali sono più visibili e la struttura aiuta davvero a orientarsi.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Segreteria e orari",
                "Modulistica",
                "Pagamenti scolastici",
                "Ricevimento famiglie",
                "Calendario scolastico",
                "Accessibilità e URP",
              ].map((service) => (
                <div key={service} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <h4 className="font-semibold">{service}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    Accesso diretto, linguaggio semplice e layout più chiaro per ridurre i clic inutili.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-6">
            <p className="text-sm text-slate-400">In evidenza</p>
            <h3 className="mt-2 text-2xl font-semibold">Accesso rapido ai servizi</h3>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
              {quickLinks.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
