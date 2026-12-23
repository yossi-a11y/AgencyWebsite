import { useEffect, useRef, useState, type CSSProperties } from "react";

const links = [
  { label: "About", href: "/about/" },
  { label: "Selected works", href: "https://www.behance.net/sura_agency " },
  { label: "Contact us", href: "/contact-us/" },
];

const about = [
  "For us, it is about having the confidence to do things our own way, to try something different, and to make work that feels true.",
  "We work with brands, businesses, and people across photography, video, social media, design, and creative production.",
  "Sometimes we help shape a brand from the beginning. Sometimes we create content, build a campaign, or simply make something look and feel better.",
  "There is no fixed formula to how we work. Every project is different, so we take the time to understand the people, the idea, and what needs to be made.",
  "We like good ideas, strong visuals, and work that feels honest to the people behind it.",
];

const hitArea = "grid size-11 shrink-0 cursor-pointer place-items-center";

function Icon({ name }: { name: "instagram" | "menu" | "close" }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {name === "instagram" ? (
        <>
          <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="4.5" />
          <circle cx="12" cy="12" r="3.75" />
          <circle cx="16.8" cy="7.2" r="1.05" fill="currentColor" stroke="none" />
        </>
      ) : (
        <path d={name === "menu" ? "M4 8.25h16M4 15.75h16" : "m5 5 14 14M19 5 5 19"} />
      )}
    </svg>
  );
}

function Header({ path }: { path: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-10 flex items-center justify-between px-[clamp(1.5rem,2.41vw,2rem)] py-[clamp(0.875rem,calc(2.41vw-0.625rem),1.375rem)]">
      <a
        href="/"
        aria-current={path === "/" ? "page" : undefined}
        style={path === "/" ? { fontFamily: '"Aktiv Grotesk", var(--font-display)' } : undefined}
        className="inline-flex min-h-11 items-center font-display text-[clamp(1.25rem,calc(1.178rem+0.36vw),1.5rem)] leading-none font-extrabold"
      >
        {path === "/" ? "SURA STUDIO®" : "SURA AGENCY®"}
      </a>
      <div className="-mr-2.5 flex items-center">
        <a
          href="https://www.instagram.com/sura___agency/"
          aria-label="Instagram"
          className={hitArea}
        >
          <Icon name="instagram" />
        </a>
        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="site-menu"
          className={hitArea}
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <Icon name="menu" />
        </button>
      </div>
      <dialog
        id="site-menu"
        ref={dialog}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-auto bg-white text-ink"
      >
        <button
          type="button"
          autoFocus
          aria-label="Close menu"
          className={`${hitArea} absolute top-2 right-[clamp(1rem,3.61vw,3rem)]`}
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" />
        </button>
        <nav aria-label="Main menu" className="px-6 pt-[4.5rem] pb-8 text-center">
          <ul className="flex flex-col items-center gap-2 text-[clamp(1.8rem,calc(1.5716rem+1.142vw),2.592rem)]">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  onClick={() => dialog.current?.close()}
                  className="inline-flex min-h-11 items-center decoration-1 underline-offset-6 hover:underline aria-[current=page]:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}

function Home() {
  const [imageFailed, setImageFailed] = useState(false);
  const [logoTurn, setLogoTurn] = useState(false);
  const [logoReady, setLogoReady] = useState(false);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const showLogo = logoTurn && logoReady;

  useEffect(() => {
    if (!logoReady || paused) return;
    const timer = window.setInterval(() => setLogoTurn((current) => !current), 5000);
    return () => window.clearInterval(timer);
  }, [logoReady, paused]);

  return (
    <>
      {!imageFailed && (
        <img
          src={`${import.meta.env.BASE_URL}sura-coast.webp`}
          alt=""
          fetchPriority="high"
          onError={() => setImageFailed(true)}
          className="pointer-events-none absolute inset-0 size-full object-cover object-right-bottom"
        />
      )}
      <main className="relative z-0 grid flex-1 place-items-center px-5 pb-[clamp(0.75rem,2vw,1.75rem)]">
        <div className="relative w-fit max-w-full">
          <h1 className={`text-center font-display text-[clamp(2.15rem,calc(1.48rem+5.56vw),6.45rem)] leading-[0.9] ${showLogo ? "opacity-0" : ""}`}>
            <span style={{ fontFamily: "\"Aktiv Grotesk\"", fontWeight: 900 }} className="block">BUILT TO BE</span>
            <span style={{ fontFamily: "\"Aktiv Grotesk\"", fontWeight: 900 }} className="mt-1 block">SEEN®</span>
          </h1>
          <img
            src={`${import.meta.env.BASE_URL}sura-logo.svg`}
            alt={showLogo ? "SURA STUDIO® / SURA AGENCY®" : ""}
            width={978}
            height={90}
            onLoad={() => setLogoReady(true)}
            onError={() => setLogoReady(false)}
            className={`absolute inset-0 m-auto h-auto w-full ${showLogo ? "" : "invisible"}`}
          />
        </div>
        {logoReady && (
          <button
            type="button"
            aria-label={paused ? "Play homepage rotation" : "Pause homepage rotation"}
            className={`${hitArea} absolute right-6 bottom-2 rounded-full bg-ink text-white`}
            onClick={() => setPaused((current) => !current)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
              <path d={paused ? "M9 5v14l11-7z" : "M8 5h3v14H8zm5 0h3v14h-3z"} />
            </svg>
          </button>
        )}
      </main>
    </>
  );
}

function About() {
  return (
    <main className="mx-auto w-full max-w-[796px] space-y-4 px-[clamp(1.5rem,3.61vw,3rem)] pt-[clamp(2rem,4.82vw,4rem)] pb-16 text-[clamp(1.042rem,calc(0.982rem+0.3vw),1.25rem)] leading-[1.6]">
      <h1 className="font-bold">SURA STUDIO® / SURA AGENCY® is a creative studio based in South Lombok.</h1>
      <p>
        The name SURA comes from the Javanese word <em>sura</em>, associated with courage, strength,
        and spirit.
      </p>
      {about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p className="font-bold">No fixed formula. Just good work with good people.</p>
    </main>
  );
}

function Contact() {
  return (
    <main className="mx-auto w-full max-w-[796px] px-[clamp(1.5rem,3.61vw,3rem)] pt-[clamp(2rem,4.82vw,4rem)] pb-16 text-[clamp(1.042rem,calc(0.982rem+0.3vw),1.25rem)] leading-[1.6]">
      <h1 className="mb-4 font-display text-[clamp(1.8rem,calc(1.5716rem+1.142vw),2.592rem)] leading-tight font-semibold">
        Let’s touch
      </h1>
      <address className="not-italic">
        <p>SURA AGENCY®</p>
        <p>Selong Belanak, South Lombok Indonesia</p>
        <div className="mt-2 flex flex-col items-start">
          <a
            href="mailto:info@sura.agency"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            info@sura.agency
          </a>
          <a
            href="tel:+6282359236748"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            +62 823-5923-6748
          </a>
        </div>
      </address>
    </main>
  );
}

export default function App() {
  const path = `${window.location.pathname.replace(/\/+$/, "")}/`;
  const isAbout = path === "/about/";
  const isContact = path === "/contact-us/";
  const isHome = !isAbout && !isContact;

  return (
    <div
      className={`relative isolate flex min-h-svh flex-col ${isHome ? "bg-linear-to-b from-[#d6d7db] via-[#64aeb4] to-[#087485]" : "bg-white"}`}
    >
      <Header path={path} />
      {isAbout ? <About /> : isContact ? <Contact /> : <Home />}
      <footer style={{ "--figma-make-local-effect-type": "INNER_SHADOW", boxShadow: "rgba(0, 0, 0, 0.25) 0px 4px 4px 0px, rgba(0, 0, 0, 0.25) 0px 4px 4px 0px inset", fontFamily: "Geist", fontWeight: 600, lineHeight: "18px", fontSize: "12px" } as CSSProperties}
        className={`relative mt-auto px-[clamp(1.5rem,2.41vw,2rem)] pt-6 pb-4 text-center font-display text-sm leading-5 font-semibold ${isHome ? "bg-linear-to-t from-black/75 via-black/60 to-transparent text-white" : "text-ink"}`}
      >
        {path === "/" ? "SURA STUDIO® 2026" : "SURA AGENCY® 2026"}
      </footer>
    </div>
  );
}
