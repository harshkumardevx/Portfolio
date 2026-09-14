import { useEffect, useRef, useState, useCallback } from "react";
import { experiences } from "../../data/experience";

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_STANDARD = "cubic-bezier(0.4, 0, 0.2, 1)";

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setReduced(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return reduced;
};

const Experience = () => {
  const stageRef = useRef(null);
  const axisRef = useRef(null);
  const stageInnerRef = useRef(null);
  const fillRef = useRef(null);
  const itemRefs = useRef([]);
  const rafId = useRef(null);

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(() => new Set());
  const reducedMotion = usePrefersReducedMotion();

  // --- Smooth pointer tilt, driven by rAF + lerp instead of React state,
  // so the surface tracks the cursor instead of chasing it on a CSS timer.
  useEffect(() => {
    if (reducedMotion) return;

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.09;
      current.current.y += (target.current.y - current.current.y) * 0.09;

      if (stageInnerRef.current) {
        stageInnerRef.current.style.transform = `rotateX(${current.current.x}deg) rotateY(${current.current.y}deg)`;
      }
      if (axisRef.current) {
        axisRef.current.style.transform = `translateX(-50%) rotateY(${current.current.y}deg)`;
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, [reducedMotion]);

  const handleMouseMove = useCallback(
    (e) => {
      if (reducedMotion) return;
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      target.current = {
        x: (y - 0.5) * -3,
        y: (x - 0.5) * 5,
      };
    },
    [reducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    target.current = { x: 0, y: 0 };
  }, []);

  // --- Scroll-linked fill on the center axis: purposeful motion that
  // answers scrolling, replacing the old ambient pulsing loop.
  useEffect(() => {
    let ticking = false;

    const updateFill = () => {
      ticking = false;
      const el = stageRef.current;
      const fill = fillRef.current;
      if (!el || !fill) return;

      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const total = rect.height + viewportH;
      const passed = viewportH - rect.top;
      const progress = Math.min(1, Math.max(0, passed / total));

      fill.style.height = `${progress * 100}%`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateFill);
      }
    };

    updateFill();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // --- One deliberate entrance moment: each item reveals as it enters
  // view, rather than appearing inert or all at once.
  useEffect(() => {
    // No need to populate `visible` here when reduced motion is on —
    // isVisible already short-circuits via `|| reducedMotion` at render
    // time, so skip the observer entirely rather than syncing state.
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.dataset.index);
          setVisible((prev) => {
            if (prev.has(index)) return prev;
            const next = new Set(prev);
            next.add(index);
            return next;
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -10% 0px" }
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#0a0a0b] py-28 sm:py-36 lg:py-44"
    >
      <style>{`
        @keyframes experienceYearFade {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0.96); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>

      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute left-1/2 top-1/2 h-150 w-150
          -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4a84b]
          opacity-[0.018] blur-[180px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#d4a84b]" />
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#737373]">
              Experience
            </p>
          </div>
          <span className="font-mono text-xs tracking-[0.25em] text-[#404040]">
            05 / 06
          </span>
        </div>

        {/* Intro */}
        <div className="mb-20">
          <h2 className="max-w-5xl font-serif text-6xl leading-[0.84] tracking-tighter text-[#f5f5f5] sm:text-7xl lg:text-[110px]">
            Still
            <br />
            <span className="text-[#737373]">becoming.</span>
          </h2>

          <div className="mt-10 flex max-w-xl items-start gap-5">
            <span aria-hidden="true" className="mt-2 h-px w-10 shrink-0 bg-[#d4a84b]" />
            <p className="text-sm leading-7 text-[#8a8a8a]">
              There isn't a straight line from learning to building. It's a collection of
              experiments, problems, projects, and everything learned along the way.
            </p>
          </div>
        </div>

        {/* Experience Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative min-h-190 overflow-hidden border-y border-[#242424]"
          style={{ perspective: reducedMotion ? "none" : "1800px" }}
        >
          {/* Perspective floor */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-x-0 bottom-0 h-[45%] opacity-[0.035]
              [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)]
              [background-size:80px_80px]
              [transform:perspective(500px)_rotateX(65deg)]
              [transform-origin:bottom]
            "
          />

          {/* Center axis */}
          <div
            ref={axisRef}
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-[#242424] md:block"
          >
            {/* Scroll-linked progress fill, replaces the old looping pulse */}
            <div
              ref={fillRef}
              className="absolute left-0 top-0 w-px bg-[#d4a84b]"
              style={{
                height: "0%",
                transition: reducedMotion ? "none" : `height 120ms linear`,
                boxShadow: "0 0 12px rgba(212, 168, 75, 0.45)",
              }}
            />
          </div>

          {/* Giant center text */}
          <div
            key={active}
            aria-hidden="true"
            className="
              pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2
              select-none font-serif text-[220px] leading-none text-[#101010] md:block lg:text-[300px]
            "
            style={{
              animation: reducedMotion ? "none" : "experienceYearFade 500ms " + EASE_OUT,
            }}
          >
            {experiences[active]?.period?.slice(0, 4)}
          </div>

          {/* Experiences */}
          <ol
            ref={stageInnerRef}
            className="relative z-10 flex min-h-190 list-none flex-col justify-center gap-20 py-20 md:gap-28"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            {experiences.map((experience, index) => {
              const isActive = active === index;
              const isLeft = index % 2 === 0;
              const isVisible = visible.has(index) || reducedMotion;

              return (
                <li
                  key={experience.number}
                  ref={(el) => (itemRefs.current[index] = el)}
                  data-index={index}
                  tabIndex={0}
                  aria-current={isActive ? "true" : undefined}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`
                    group relative flex w-full cursor-pointer
                    rounded-sm outline-none
                    focus-visible:ring-2 focus-visible:ring-[#d4a84b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0a0a0b]
                    ${isLeft ? "md:justify-start" : "md:justify-end"}
                  `}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(28px)",
                    transition: `opacity 700ms ${EASE_OUT}, transform 700ms ${EASE_OUT}`,
                    transitionDelay: isVisible ? `${(index % 4) * 70}ms` : "0ms",
                  }}
                >
                  {/* Connection point */}
                  <div
                    aria-hidden="true"
                    className="
                      absolute left-1/2 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2
                      rounded-full border border-[#404040] bg-[#050505] md:block
                    "
                    style={{
                      transform: `translate(-50%, -50%) ${
                        reducedMotion ? "" : "translateZ(60px)"
                      } scale(${isActive ? 1.8 : 1})`,
                      transition: `transform 400ms ${EASE_STANDARD}`,
                    }}
                  >
                    <span
                      className={`absolute inset-1 rounded-full bg-[#d4a84b] transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>

                  {/* Horizontal connector */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-1/2 hidden h-px bg-[#242424] md:block ${
                      isLeft ? "right-1/2" : "left-1/2"
                    }`}
                    style={{
                      width: isActive ? "90px" : "45px",
                      backgroundColor: isActive ? "#3a3324" : "#242424",
                      transition: `width 400ms ${EASE_STANDARD}, background-color 400ms ${EASE_STANDARD}`,
                    }}
                  />

                  {/* Content */}
                  <div
                    className={`relative w-full md:w-[42%] ${isLeft ? "md:pr-16" : "md:pl-16"}`}
                    style={{
                      transform:
                        isActive && !reducedMotion ? "translateZ(80px)" : "translateZ(0px)",
                      transition: `transform 500ms ${EASE_OUT}`,
                    }}
                  >
                    {/* Year */}
                    <div className="mb-5 flex items-center gap-4">
                      <span
                        className={`font-mono text-[10px] tracking-[0.2em] transition-colors duration-300 ${
                          isActive ? "text-[#d4a84b]" : "text-[#5c5c5c]"
                        }`}
                      >
                        {experience.number}
                      </span>
                      <span aria-hidden="true" className="h-px w-5 bg-[#242424]" />
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                        {experience.period}
                      </span>
                    </div>

                    {/* Company */}
                    <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#8a8a8a]">
                      {experience.company}
                    </p>

                    {/* Role */}
                    <h3
                      className={`font-serif text-4xl leading-[0.92] tracking-[-0.04em] transition-colors duration-500 sm:text-5xl ${
                        isActive ? "text-[#f5f5f5]" : "text-[#8a8a8a]"
                      }`}
                    >
                      {experience.role}
                    </h3>

                    {/* Description — always expanded on mobile (no hover
                        there to reveal it); only collapses on desktop
                        where hover/focus genuinely drives the reveal. */}
                    <div
                      className="grid grid-rows-[1fr] opacity-100 md:opacity-100"
                      style={{
                        gridTemplateRows: isActive ? "1fr" : undefined,
                        transition: `grid-template-rows 450ms ${EASE_STANDARD}, opacity 450ms ${EASE_STANDARD}`,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-6 max-w-md text-sm leading-7 text-[#8a8a8a]">
                          {experience.description}
                        </p>

                        {/* Stack */}
                        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                          {experience.stack.map((item) => (
                            <span
                              key={item}
                              className="text-[9px] uppercase tracking-[0.17em] text-[#5c5c5c] transition-colors duration-300 group-hover:text-[#8a8a8a]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Active underline */}
                    <div
                      aria-hidden="true"
                      className={`mt-7 h-px bg-[#d4a84b] ${
                        isActive ? "w-full opacity-100" : "w-0 opacity-0"
                      }`}
                      style={{ transition: `width 550ms ${EASE_OUT}, opacity 550ms ${EASE_OUT}` }}
                    />
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Stage labels */}
          <div className="absolute bottom-5 left-5 right-5 flex justify-between">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">Origin</span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">
              In progress
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 flex flex-col justify-between gap-3 sm:flex-row">
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">
            2024 — Present
          </span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">
            The journey continues
          </span>
        </div>
      </div>
    </section>
  );
};

export default Experience;