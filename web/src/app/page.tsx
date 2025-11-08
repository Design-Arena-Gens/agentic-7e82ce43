const videoHighlights = [
  {
    title: "Blockbuster Breakdown",
    description:
      "Sabse naya review drop ho chuka hai! Full spoiler-free breakdown of the weekend blockbuster with BTS trivia.",
    tag: "🔥 Trending Now",
  },
  {
    title: "Fan Poll Verdict",
    description:
      "Community ne decide kiya: kaun sa character ne show churaya? Dekho votes aur shout-outs in the recap!",
    tag: "🗳️ Poll Result",
  },
  {
    title: "Behind The Scenes",
    description:
      "Set ki masti, candid bloopers aur host-only reactions. Ekdum raw, ekdum asli!",
    tag: "🎬 Exclusive",
  },
];

const communityShoutouts = [
  {
    name: "Riya",
    comment:
      "Best moment tha jab twist reveal hua! Goosebumps aur nostalgia ek saath ❤️",
    timeAgo: "2 ghante pehle",
  },
  {
    name: "Aditya",
    comment: "Background score pe detailed breakdown please, woh feel alag hi thi!",
    timeAgo: "Kal raat",
  },
  {
    name: "Meera",
    comment: "Movie ka naam guess kar liya... comment me drop kar diya hai 😉",
    timeAgo: "Abhi abhi",
  },
];

const upcomingPremieres = [
  {
    title: "Desi Superhero Universe",
    date: "Friday Live Watch Party",
    detail: "Live chat + instant meme drops. Bell icon daba do!",
  },
  {
    title: "Retro Remix Marathon",
    date: "Sunday Special",
    detail: "90s vibes + aaj ka swag. Outfit challenge bhi hoga!",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-600/40 via-neutral-950 to-emerald-500/30 blur-3xl" aria-hidden />
      <div className="absolute left-1/2 top-16 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-purple-500/30 blur-[160px]" aria-hidden />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-24 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-6 text-balance">
          <span className="inline-flex w-max items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.2em] text-purple-100 backdrop-blur">
            Swagat Hai 👋
          </span>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Hello guys, swagat hai aapka mere YouTube channel par!
          </h1>
          <p className="max-w-2xl text-lg text-white/80 sm:text-xl">
            Entertainment ka sabse energetic adda. Reviews, reactions, memes aur bahut saara pyaar. Subscribe karo, like & share karo aur niche comment karo apna favorite moment!
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 px-6 py-3 text-base font-semibold shadow-lg shadow-purple-500/30 transition hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
            >
              Subscribe Now
            </a>
            <a
              href="#community"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white/80 transition hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Comment The Best Part ↓
            </a>
          </div>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-label="Video Highlights">
          {videoHighlights.map((highlight) => (
            <article
              key={highlight.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="absolute inset-0 -z-10 opacity-0 transition group-hover:opacity-100">
                <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-purple-500/30 blur-3xl" aria-hidden />
              </div>
              <p className="text-sm text-purple-200/90">{highlight.tag}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{highlight.title}</h2>
              <p className="mt-3 text-base text-white/70">{highlight.description}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-100">
                Dekho Abhi →
              </div>
            </article>
          ))}
        </section>

        <section
          id="community"
          className="grid gap-10 rounded-[2.75rem] border border-white/10 bg-white/5 px-6 py-10 md:grid-cols-[1.2fr_1fr] md:px-10"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-bold text-white">Community Spotlight</h2>
              <p className="text-base text-white/70">
                Aapke comments hi iss channel ki jaan hain. Movie ka naam guess kar liya? Neeche drop karo aur shayad tumhara comment agle video me feature ho jaaye!
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {communityShoutouts.map((shoutout) => (
                <blockquote
                  key={shoutout.name}
                  className="rounded-3xl border border-white/10 bg-black/40 px-5 py-4 text-base text-white/80 shadow-lg shadow-black/20"
                >
                  <p className="font-medium text-white">{shoutout.name}</p>
                  <p className="mt-1 leading-relaxed">“{shoutout.comment}”</p>
                  <footer className="mt-3 text-xs uppercase tracking-wide text-white/40">
                    {shoutout.timeAgo}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
          <aside className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-black/50 p-6">
            <div>
              <h3 className="text-xl font-semibold text-white">Next Premieres</h3>
              <p className="mt-2 text-sm text-white/60">
                Notification bell on rakho — koi bhi drop miss mat karo!
              </p>
              <ul className="mt-6 space-y-4 text-sm text-white/75">
                {upcomingPremieres.map((premiere) => (
                  <li key={premiere.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-white font-semibold">{premiere.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-purple-200">
                      {premiere.date}
                    </p>
                    <p className="mt-2 text-sm text-white/70">{premiere.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-purple-400/40 bg-purple-500/20 p-5 text-sm text-purple-50">
              <p className="font-semibold">Shout-out Wall</p>
              <p className="mt-2 text-purple-100/80">
                #SwagatFam tag use karo aur apne favorite dialogue ke saath story share karo. Spotlight aapka wait kar raha hai!
              </p>
            </div>
          </aside>
        </section>

        <footer className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-6 py-8 text-sm text-white/70 sm:flex-row sm:px-10">
          <p>
            Thanks for watching — like, share aur subscribe karna na bhulo! Movie ka naam jaan&apos;ne ke liye comment down below.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 transition hover:border-white hover:text-white"
            >
              Instagram
            </a>
            <a
              href="https://discord.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 transition hover:border-white hover:text-white"
            >
              Discord
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
