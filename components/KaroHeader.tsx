"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useKaro } from "./KaroContext";
import { PillButton } from "./PillButton";
import { AgrimaMarkSvg, AgrimaWordmark, BrutArrowSvg } from "@/lib/karo-svgs";
import { PORTFOLIO_COPY } from "@/lib/agrima-data";
import {
  CAT_REACTIONS,
  playCatChirp,
  triggerCatBounce,
} from "@/lib/cat-reactions";

export function KaroHeader() {
  const pathname = usePathname();
  const {
    activeProof,
    closeProof,
    openProofById,
    isTalkDrawerOpen,
    openTalkDrawer,
    closeTalkDrawer,
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    setCursorHoverLabel,
  } = useKaro();

  const headerCatRef = useRef<HTMLButtonElement>(null);
  const headerCatAudioRef = useRef<AudioContext | null>(null);
  const headerCatTimerRef = useRef<number | null>(null);
  const [headerCatBubble, setHeaderCatBubble] = useState<string | null>(null);
  const [headerCatCount, setHeaderCatCount] = useState(0);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    brand: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  useEffect(() => {
    return () => {
      if (headerCatTimerRef.current) {
        window.clearTimeout(headerCatTimerRef.current);
      }
    };
  }, []);

  const handleHeaderCatClick = () => {
    const nextCount = headerCatCount + 1;
    setHeaderCatCount(nextCount);
    const msg =
      nextCount % 5 === 0
        ? `×${nextCount} HAPPY!`
        : CAT_REACTIONS[nextCount % CAT_REACTIONS.length];

    setHeaderCatBubble(msg);
    if (headerCatTimerRef.current) {
      window.clearTimeout(headerCatTimerRef.current);
    }
    headerCatTimerRef.current = window.setTimeout(() => {
      setHeaderCatBubble(null);
    }, 1150);

    playCatChirp(headerCatAudioRef, 2);
    triggerCatBounce(headerCatRef.current, nextCount, {
      hopY: 12,
      tiltDeg: nextCount % 2 === 0 ? -15 : 15,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      closeTalkDrawer();
      setFormState({ name: "", email: "", brand: "", message: "" });
    }, 1800);
  };

  return (
    <>
      <header className="fixed z-100 left-0 top-0 right-0 px-(--grid-margin) py-3 lg:pt-[2.05svh] lg:pb-5 bg-white/95 backdrop-blur-md border-b border-black/10 lg:border-b-0 lg:backdrop-blur-none lg:bg-transparent lg:bg-gradient-to-b lg:from-white/95 lg:via-white/80 lg:to-transparent flex justify-between items-center text-[12px] sm:text-small-p lg:text-details pointer-events-none">
        {/* Left: Brand Wordmark + Interactive Header Cat */}
        <div className="pointer-events-auto flex items-center gap-[0.16em] text-[12px] lg:text-[0.88svw] px-1 py-0.5">
          <Link
            href="/"
            aria-label="Agrima Dwivedi Home"
            className="block w-max leading-[0.8] focus-visible:outline-2 focus-visible:outline-[#0012FF]"
          >
            <AgrimaWordmark color="#000000" showCat={false} />
          </Link>

          <div className="relative flex items-center justify-center">
            {headerCatBubble && (
              <span className="pointer-events-none absolute top-full mt-1.5 left-0 sm:left-1/2 sm:-translate-x-1/2 bg-[#0012FF] text-white text-[10px] font-bold uppercase tracking-tight px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-md z-50">
                {headerCatBubble}
              </span>
            )}
            <button
              ref={headerCatRef}
              type="button"
              aria-label="Pet header cat mascot"
              onClick={handleHeaderCatClick}
              onMouseEnter={(e) => {
                setCursorHoverLabel("BOOP");
                gsap.to(e.currentTarget, {
                  scale: 1.15,
                  duration: 0.2,
                  overwrite: "auto",
                });
              }}
              onMouseLeave={(e) => {
                setCursorHoverLabel(null);
                gsap.to(e.currentTarget, {
                  scale: 1,
                  duration: 0.25,
                  overwrite: "auto",
                });
              }}
              className="p-0.5 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-[#0012FF] origin-center"
            >
              <AgrimaMarkSvg color="#000000" className="w-[1.5em] h-[1.5em]" />
            </button>
          </div>
        </div>

        {/* Center Navigation (Exact 4 items requested by user) */}
        <nav className="hidden lg:block pointer-events-auto">
          <ul className="flex items-center gap-[0.45em]">
            <li>
              <PillButton href="/#services">SERVICES</PillButton>
            </li>
            <li>
              <PillButton href="/#about">ABOUT ME</PillButton>
            </li>
            <li>
              <PillButton href="/#testimonials">TESTIMONIALS</PillButton>
            </li>
            <li>
              <PillButton onClick={openTalkDrawer}>TALK TO ME</PillButton>
            </li>
          </ul>
        </nav>

        {/* Right Actions (Desktop) */}
        <div className="hidden lg:flex items-center gap-[0.45em] pointer-events-auto">
          <PillButton href="/work">MY WORK</PillButton>
          <PillButton href="/resume">RESUME</PillButton>
        </div>

        {/* Right Actions (Mobile) */}
        <div className="flex lg:hidden items-center gap-[0.45em] pointer-events-auto">
          <PillButton href="/work">WORK</PillButton>
          <PillButton onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? "CLOSE" : "MENU"}
          </PillButton>
        </div>
      </header>

      {/* Proof of Work Case Study Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-106 transition-opacity duration-400 ${
          activeProof
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-white/45 backdrop-blur-md"
          onClick={closeProof}
        />
        {activeProof && (
          <aside className="fixed top-0 right-0 bottom-0 z-10 w-full md:w-[75vw] lg:w-1/2 bg-white text-black border-l border-black/20 overflow-y-auto shadow-2xl px-(--grid-margin) pt-[2.2svh] pb-[5svh]">
            <div className="sticky top-0 z-20 flex items-center justify-between bg-white/95 backdrop-blur-sm pb-4 border-b border-black/15">
              <span className="text-details tracking-tight uppercase font-bold text-[#0012FF]">
                [ {activeProof.pillarLabel} ]
              </span>
              <PillButton
                variant="solid-blue"
                onClick={closeProof}
                className="text-details"
              >
                CLOSE
              </PillButton>
            </div>

            <div className="pt-6 space-y-6">
              <div>
                <p className="text-details tracking-tight uppercase text-black/60 mb-2">
                  {activeProof.shortLabel}
                </p>
                <h2 className="text-title-xl font-bold leading-[0.88] tracking-normal uppercase">
                  {activeProof.title}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeProof.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-black rounded-[50px] px-3 py-1 text-details tracking-tight uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {(activeProof.gallery?.length || activeProof.imageSrc) && (
                <div>
                  <p className="text-details font-bold tracking-tight uppercase mb-3">
                    [ CAMPAIGN VISUALS &amp; PROOF ]
                  </p>
                  <div
                    className={`grid gap-3 ${
                      (activeProof.gallery?.length ?? 1) > 1
                        ? "grid-cols-1 sm:grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {(activeProof.gallery && activeProof.gallery.length > 0
                      ? activeProof.gallery
                      : [
                          {
                            src: activeProof.imageSrc!,
                            caption: activeProof.title,
                          },
                        ]
                    ).map((media) => (
                      <figure
                        key={media.src}
                        className="border border-black/15 bg-[#FAFAFA] overflow-hidden"
                      >
                        <div className="aspect-[16/10] w-full bg-white flex items-center justify-center overflow-hidden">
                          <img
                            src={media.src}
                            alt={media.caption}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <figcaption className="px-3 py-2 border-t border-black/10 text-[12px] leading-snug text-black/80 tracking-tight">
                          {media.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              <div className="border border-black/15 p-5 bg-[#FAFAFA]">
                <p className="text-details font-bold tracking-tight uppercase text-[#0012FF] mb-2">
                  ( OVERVIEW )
                </p>
                <p className="text-small-p leading-[1.4] tracking-tight">
                  {activeProof.summary}
                </p>
              </div>

              <div>
                <p className="text-details font-bold tracking-tight uppercase mb-2">
                  [ FUNNEL LEAK &amp; DIAGNOSIS ]
                </p>
                <p className="text-small-p leading-[1.45] tracking-tight text-black/85">
                  {activeProof.funnelDiagnosis}
                </p>
              </div>

              <div>
                <p className="text-details font-bold tracking-tight uppercase mb-3">
                  [ STRATEGY &amp; EXECUTION ]
                </p>
                <ul className="space-y-3 border-t border-black/15 pt-3">
                  {activeProof.executionHighlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-small-p leading-[1.4] tracking-tight"
                    >
                      <span className="text-[#0012FF] font-bold">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-details font-bold tracking-tight uppercase mb-3">
                  [ KEY DELIVERABLES ]
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {activeProof.deliverables.map((del) => (
                    <div
                      key={del}
                      className="border border-black/20 p-3 text-details font-bold tracking-tight uppercase"
                    >
                      {del}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <PillButton
                    href="/work"
                    onClick={closeProof}
                    className="text-details"
                  >
                    VIEW ALL PROOF OF WORK
                  </PillButton>
                  {activeProof.liveUrl && (
                    <PillButton
                      href={activeProof.liveUrl.href}
                      external
                      className="text-details"
                    >
                      <span>{activeProof.liveUrl.label}</span>
                      <BrutArrowSvg className="w-[11px] h-[11px]" />
                    </PillButton>
                  )}
                </div>
                <PillButton
                  variant="solid-blue"
                  onClick={() => {
                    closeProof();
                    openTalkDrawer();
                  }}
                  className="text-details"
                >
                  <span>WORK WITH AGRIMA</span>
                  <BrutArrowSvg className="w-[11px] h-[11px]" />
                </PillButton>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Talk To Me Slide-Over Contact Drawer */}
      <div
        className={`fixed inset-0 z-106 transition-opacity duration-400 ${
          isTalkDrawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
          onClick={closeTalkDrawer}
        />
        <aside
          aria-label="Talk to Agrima"
          className="fixed top-0 right-0 bottom-0 z-10 w-full md:w-[70vw] lg:w-[38vw] bg-white text-[#0012FF] border-l border-[#0012FF] px-(--grid-margin) pt-5 lg:pt-[2svh] pb-8 lg:pb-[3svh] flex flex-col justify-between overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: isTalkDrawerOpen ? "translateX(0%)" : "translateX(100%)",
          }}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-title-xxl font-bold leading-[0.82] tracking-normal uppercase text-[#0012FF]">
                TALK TO
                <br />
                AGRIMA
              </h2>
              <PillButton
                variant="solid-blue"
                onClick={closeTalkDrawer}
                className="text-[12px] sm:text-small-p lg:text-details shrink-0"
              >
                CLOSE
              </PillButton>
            </div>

            <p className="mt-4 text-small-p tracking-tight text-black">
              <strong>I think this has potential. (Us, I mean.)</strong>
            </p>
            <p className="mt-1 text-details tracking-tight text-black/75">
              Tell me what you&apos;re building and where the funnel feels stuck.
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-details tracking-tight uppercase">
              <a
                href={`mailto:${PORTFOLIO_COPY.contact.email}`}
                className="pseudo-underline is-active font-bold text-[#0012FF]"
              >
                {PORTFOLIO_COPY.contact.email}
              </a>
              <a
                href={PORTFOLIO_COPY.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pseudo-underline text-black"
              >
                LINKEDIN
              </a>
              <a
                href={PORTFOLIO_COPY.contact.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="pseudo-underline text-black"
              >
                TWITTER
              </a>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4 text-black">
              <input
                id="talk-name"
                name="name"
                type="text"
                autoComplete="name"
                aria-label="Your Name"
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="w-full border-b border-black py-2.5 text-small-p tracking-tight bg-transparent focus:outline-none placeholder:text-black/45"
              />
              <input
                id="talk-email"
                name="email"
                type="email"
                autoComplete="email"
                aria-label="Email address"
                required
                placeholder="Email*"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="w-full border-b border-black py-2.5 text-small-p tracking-tight bg-transparent focus:outline-none placeholder:text-black/45"
              />
              <input
                id="talk-brand"
                name="brand"
                type="text"
                autoComplete="url"
                aria-label="Brand or Website URL"
                placeholder="Brand / Website URL"
                value={formState.brand}
                onChange={(e) =>
                  setFormState({ ...formState, brand: e.target.value })
                }
                className="w-full border-b border-black py-2.5 text-small-p tracking-tight bg-transparent focus:outline-none placeholder:text-black/45"
              />
              <textarea
                id="talk-message"
                name="message"
                aria-label="Project details"
                rows={4}
                placeholder="What are you building & what help do you need? (Get Found / Make Your Case / Make It Loved)"
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full border-b border-black py-2.5 text-small-p tracking-tight bg-transparent focus:outline-none resize-none placeholder:text-black/45"
              />

              <div className="pt-3">
                {submitted ? (
                  <div className="w-full rounded-[50px] bg-[#0012FF] text-white py-3 text-center text-small-p font-bold uppercase tracking-tight">
                    NOTE SENT TO AGRIMA ✓
                  </div>
                ) : (
                  <PillButton
                    type="submit"
                    variant="solid-blue"
                    className="w-full text-[13px] sm:text-small-p lg:text-cta-m"
                    innerClassName="w-full py-[0.45em]"
                  >
                    SEND NOTE
                  </PillButton>
                )}
              </div>
            </form>
          </div>

          <div className="pt-6 border-t border-[#0012FF]/20 flex items-center justify-between text-details tracking-tight uppercase">
            <button
              type="button"
              onClick={() => openProofById("traffic-case-studies")}
              className="underline hover:text-black"
            >
              SEE PROOF OF WORK
            </button>
            <Link
              href="/contact"
              onClick={closeTalkDrawer}
              className="underline hover:text-black"
            >
              FULL CONTACT PAGE →
            </Link>
          </div>
        </aside>
      </div>

      {/* Mobile Fullscreen Menu Drawer */}
      <div
        className={`fixed inset-0 z-99 bg-white text-black px-(--grid-margin) pt-[76px] sm:pt-[84px] pb-8 overflow-y-auto flex flex-col justify-between gap-6 lg:hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMobileMenuOpen
            ? "translate-y-0 pointer-events-auto"
            : "-translate-y-full pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-2">
          <PillButton
            href="/#services"
            onClick={closeMobileMenu}
            className="w-full text-title-l"
            innerClassName="w-full"
          >
            SERVICES
          </PillButton>
          <PillButton
            href="/#about"
            onClick={closeMobileMenu}
            className="w-full text-title-l"
            innerClassName="w-full"
          >
            ABOUT ME
          </PillButton>
          <PillButton
            href="/#testimonials"
            onClick={closeMobileMenu}
            className="w-full text-title-l"
            innerClassName="w-full"
          >
            TESTIMONIALS
          </PillButton>
          <PillButton
            href="/work"
            onClick={closeMobileMenu}
            className="w-full text-title-l"
            innerClassName="w-full"
          >
            MY WORK
          </PillButton>
          <PillButton
            onClick={() => {
              closeMobileMenu();
              openTalkDrawer();
            }}
            className="w-full text-title-l"
            innerClassName="w-full"
          >
            TALK TO ME
          </PillButton>
          <PillButton
            href="/resume"
            onClick={closeMobileMenu}
            className="w-full text-title-l"
            innerClassName="w-full"
          >
            RESUME
          </PillButton>
        </nav>

        <div className="flex justify-center py-2">
          <img
            src="/img/star-Footer.png"
            alt=""
            className="karo-footer-star w-[32px] sm:w-[40px] h-auto"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <PillButton
            href={PORTFOLIO_COPY.contact.linkedin}
            external
            className="text-details"
          >
            LINKEDIN
          </PillButton>
          <PillButton
            href={PORTFOLIO_COPY.contact.twitter}
            external
            className="text-details"
          >
            TWITTER
          </PillButton>
          <PillButton
            href={`mailto:${PORTFOLIO_COPY.contact.email}`}
            external
            className="text-details"
          >
            EMAIL
          </PillButton>
        </div>
      </div>
    </>
  );
}
