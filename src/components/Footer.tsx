import { Arrow, Marker } from "./Icons";
import { useCurrentTime } from "../lib/smoothScroll";
import { getLenis } from "../lib/scroll";
import { TransitionLink } from "./TransitionLink";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Are.na", href: "https://www.are.na/" },
  { label: "Vimeo", href: "https://vimeo.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
];

export function Footer() {
  const losAngeles = useCurrentTime("America/Los_Angeles");
  const berlin = useCurrentTime("Europe/Berlin");

  const backToTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="edge pb-5 pt-16 sm:pt-20">
        <div className="grid gap-12 border-t border-line-dark pt-8 md:grid-cols-12 md:gap-6 md:pt-10">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2">
              <Marker className="h-2 w-2 text-signal" />
              <span className="mono-label text-paper/45">A creative studio for the senses</span>
            </div>
            <p className="mt-5 max-w-xs text-[clamp(1.15rem,1.8vw,1.5rem)] leading-[1.25] tracking-[-0.035em]">
              We build digital worlds that make people feel something.
            </p>
            <a
              href="mailto:hello@noema.studio"
              className="link-line mono-label mt-8 inline-block text-paper/65 hover:text-paper"
              data-cursor="Email us"
            >
              hello@noema.studio
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-5 md:grid-cols-2 md:pl-10">
            <div>
              <p className="mono-label mb-4 text-paper/35">Explore</p>
              <ul className="space-y-2">
                {[
                  { label: "Home", to: "/" },
                  { label: "Work", to: "/work" },
                  { label: "Studio", to: "/studio" },
                  { label: "Contact", to: "/contact" },
                ].map((item) => (
                  <li key={item.label}>
                    <TransitionLink
                      to={item.to}
                      className="link-line text-[0.95rem] tracking-[-0.02em] text-paper/70 hover:text-paper"
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono-label mb-4 text-paper/35">Follow</p>
              <ul className="space-y-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-line text-[0.95rem] tracking-[-0.02em] text-paper/70 hover:text-paper"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="mono-label mb-4 text-paper/35">Studio</p>
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <address className="not-italic text-[0.82rem] leading-relaxed text-paper/55">
                  Echo Park
                  <br />
                  Los Angeles, CA
                </address>
                <span className="mono-small text-paper/40">{losAngeles} PST</span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <address className="not-italic text-[0.82rem] leading-relaxed text-paper/55">
                  Kreuzberg
                  <br />
                  Berlin, DE
                </address>
                <span className="mono-small text-paper/40">{berlin} CET</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between gap-6 border-t border-line-dark pt-5 sm:mt-24">
          <p className="mono-label max-w-[16rem] text-paper/35 sm:max-w-none">
            NOEMA is an independent studio. There is no plan B.
          </p>
          <button
            type="button"
            onClick={backToTop}
            className="group flex shrink-0 items-center gap-2.5 text-paper/55 transition-colors hover:text-paper"
            aria-label="Back to top"
            data-cursor="Back to top"
          >
            <span className="mono-label">Back to top</span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-paper/20 transition-colors group-hover:border-paper">
              <Arrow className="h-3 w-3 -rotate-45" />
            </span>
          </button>
        </div>

        <div className="relative mt-8 sm:mt-12">
          <p className="display-tight select-none text-[clamp(4.5rem,19.5vw,21rem)] leading-[0.7] tracking-[-0.085em]">
            NOEMA
            <span className="serif ml-2 align-top text-[0.18em]">®</span>
          </p>
          <div className="mt-5 flex flex-col justify-between gap-2 border-t border-line-dark pt-4 sm:flex-row sm:items-center">
            <span className="mono-small text-paper/30">©2026 NOEMA Studio. All rights reserved.</span>
            <span className="mono-small text-paper/30">
              Los Angeles / Berlin — Built with intent
            </span>
            <span className="mono-small text-paper/30">Photography: Unsplash</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
