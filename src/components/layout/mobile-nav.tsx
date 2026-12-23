"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";

import { buttonClass, ButtonArrow } from "@/components/ui/button-link";
import { CONTACT, NAV_LINKS } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const MOTION = { open: 0.75, close: 0.55, contentOut: 0.25, rise: 0.6, stagger: 0.06 } as const;

// Lines move with transform only: different lengths come from scale-x, the X from rotate.
const LINE =
  "absolute inset-x-0 h-0.5 origin-right rounded-full bg-current transition-[translate,rotate,scale,opacity] duration-500 ease-smooth";

/** Three lines of different lengths that morph into an X. */
function MenuLines({ isCross }: { isCross: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-3.5 w-6">
      <span className={cn(LINE, "top-0", isCross && "origin-center translate-y-1.5 -rotate-45")} />
      <span className={cn(LINE, "top-1.5 scale-x-66", isCross && "scale-x-0 opacity-0")} />
      <span
        className={cn(
          LINE,
          "top-3 scale-x-83",
          isCross && "origin-center -translate-y-1.5 scale-x-100 rotate-45",
        )}
      />
    </span>
  );
}

const ROUND_BUTTON =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,scale] duration-300 ease-smooth active:scale-95";

const buttonRadius = (button: HTMLElement | null) => (button?.offsetWidth ?? 0) / 2;

/** Circle clip centred on the menu button; `radius` is in px. */
function circleAt(button: HTMLElement | null, radius: number) {
  const box = button?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : window.innerWidth;
  const y = box ? box.top + box.height / 2 : 0;
  return `circle(${radius}px at ${x}px ${y}px)`;
}

/**
 * Phone menu: a full-screen native dialog (focus trap and Esc for free) that grows as a circle from
 * its button, then lets its links rise in. Closing plays the same motion backwards.
 */
export function MobileNav() {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isCross, setIsCross] = useState(false);
  const { contextSafe } = useGSAP({ scope: dialogRef });

  const isMotionOk = () => window.matchMedia(MOTION_OK).matches;

  const animateIn = contextSafe((button: HTMLElement | null) => {
    const reach = Math.hypot(window.innerWidth, window.innerHeight);
    return (
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        // Reopening mid-close: bring back anything the close had already faded.
        .set("[data-link]", { autoAlpha: 1, y: 0 })
        .fromTo(
          "[data-panel]",
          { clipPath: circleAt(button, buttonRadius(button)) },
          { clipPath: circleAt(button, reach), duration: MOTION.open, ease: "power3.inOut" },
        )
        .fromTo(
          "[data-link]",
          { yPercent: 110 },
          { yPercent: 0, duration: MOTION.rise, stagger: MOTION.stagger },
          "-=0.4",
        )
        .fromTo(
          "[data-meta]",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "-=0.35",
        )
    );
  });

  const animateOut = contextSafe((button: HTMLElement | null, onDone: () => void) => {
    return gsap
      .timeline({ onComplete: onDone })
      .to("[data-link], [data-meta]", {
        autoAlpha: 0,
        y: 12,
        duration: MOTION.contentOut,
        ease: "power2.in",
      })
      .to("[data-panel]", {
        clipPath: circleAt(button, buttonRadius(button)),
        duration: MOTION.close,
        ease: "power3.inOut",
      })
      .set("[data-panel], [data-link], [data-meta]", { clearProps: "all" });
  });

  const handleOpen = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
    if (!isMotionOk()) return setIsCross(true);
    timelineRef.current?.kill();
    timelineRef.current = animateIn(triggerRef.current);
    // One frame later, so the close button first paints as lines and then morphs into the X.
    requestAnimationFrame(() => setIsCross(true));
  };

  const close = (onClosed?: () => void) => {
    setIsCross(false);
    const finish = () => {
      dialogRef.current?.close();
      onClosed?.();
    };
    timelineRef.current?.kill();
    if (isMotionOk()) timelineRef.current = animateOut(triggerRef.current, finish);
    else finish();
  };

  // The menu closes first; then the page glides (CSS smooth scroll) to the section.
  const handleLink = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const { hash, href } = event.currentTarget;
    close(() => {
      const target = document.querySelector(hash);
      // On the 404 and error pages there is no such section: go to the homepage instead.
      if (!target) return window.location.assign(href);
      target.scrollIntoView();
      window.history.replaceState(null, "", hash);
    });
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        onClick={handleOpen}
        className={cn(ROUND_BUTTON, "bg-ink/5 hover:bg-ink/10 md:hidden")}
      >
        <MenuLines isCross={false} />
      </button>

      <dialog
        id="mobile-nav"
        ref={dialogRef}
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          setIsOpen(false);
          setIsCross(false);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-transparent"
      >
        <div
          data-panel
          className="on-dark flex h-full flex-col bg-navy-950 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-surface sm:px-6"
        >
          {/* Same height and spot as the header, so this button lands exactly on the menu button. */}
          <div className="flex h-20 shrink-0 items-center justify-end">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => close()}
              className={cn(ROUND_BUTTON, "bg-surface/15 hover:bg-surface/25")}
            >
              <MenuLines isCross={isCross} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLink}
                className="flex min-h-18 items-center overflow-hidden border-b border-sky-300/25"
              >
                <span data-link className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="text-sm font-semibold text-signal">
                    0{index + 1}
                  </span>
                  <span className="font-display text-4xl">{link.label}</span>
                </span>
              </a>
            ))}
          </nav>
          <div data-meta className="mt-auto flex flex-col gap-4">
            <a
              href={`mailto:${CONTACT.email}`}
              className="min-h-11 py-2 text-base font-semibold break-all"
            >
              {CONTACT.email}
            </a>
            <Link
              href="/#contact"
              onClick={handleLink}
              className={buttonClass("signal", "w-full justify-between pl-6", true)}
            >
              Contact us
              <ButtonArrow variant="signal" />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
