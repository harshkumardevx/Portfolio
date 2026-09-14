import { useRef, useState } from "react";
import { focusAreas } from "../../data/about";

const About = () => {
  const visualRef = useRef(null);

  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (e) => {
    const rect = visualRef.current?.getBoundingClientRect();

    if (!rect) return;

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setRotation({
      x: (y - 0.5) * -8,
      y: (x - 0.5) * 8,
    });
  };

  const handleMouseLeave = () => {
    setRotation({
      x: 0,
      y: 0,
    });
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0a0a0b] py-28 sm:py-36 lg:py-44"
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.02]
          [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)]
          [background-size:100px_100px]
        "
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          right-[-150px]
          top-[20%]
          h-[500px]
          w-[500px]
          rounded-full
          bg-[#d4a84b]
          opacity-[0.025]
          blur-[160px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#d4a84b]" />

            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#737373]">
              About
            </p>
          </div>

          <span className="font-mono text-xs tracking-[0.25em] text-[#404040]">
            02 / 06
          </span>
        </div>

        {/* Main intro */}
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_420px] lg:gap-24">

          {/* Left */}
          <div>

            <p className="mb-7 text-[10px] uppercase tracking-[0.3em] text-[#737373]">
              01 — Who I am
            </p>

            <h2 className="max-w-3xl font-serif text-6xl leading-[0.84] tracking-[-0.055em] text-[#f5f5f5] sm:text-7xl lg:text-[100px]">
              Curious
              <br />
              by <span className="text-[#737373]">nature.</span>
            </h2>

            <div className="mt-10 max-w-xl border-l border-[#3a3324] pl-6">
              <p className="text-base leading-8 text-[#737373] sm:text-lg">
                I'm{" "}
                <span className="text-[#f5f5f5]">
                  Harsh Kumar
                </span>
                , a B.Tech CSE student and aspiring software
                developer. I enjoy understanding how things work,
                solving problems with DSA, and turning ideas into
                practical digital products.
              </p>
            </div>

            {/* Resume */}
            <div className="mt-10">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  inline-flex
                  items-center
                  gap-4
                  rounded-full
                  border
                  border-[#333]
                  px-7
                  py-3.5
                  text-sm
                  text-[#d4d4d4]
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:border-[#5a4525]
                  hover:bg-[#111]
                  hover:text-[#d4a84b]
                "
              >
                <span>Download Resume</span>

                <span className="transition-transform duration-500 group-hover:translate-y-1">
                  ↓
                </span>
              </a>
            </div>

          </div>

          {/* 3D Visual */}
          <div
  ref={visualRef}
  onMouseMove={handleMouseMove}
  onMouseLeave={handleMouseLeave}
  className="relative mx-auto aspect-square w-full max-w-[500px]"
  style={{ perspective: "1400px" }}
>
  {/* Ambient glow */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      left-1/2
      top-1/2
      h-[300px]
      w-[300px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-[#d4a84b]
      opacity-[0.035]
      blur-[120px]
    "
  />

  {/* Main stage */}
  <div
    className="absolute inset-0 transition-transform duration-700 ease-out"
    style={{
      transform: `
        rotateX(${rotation.x}deg)
        rotateY(${rotation.y}deg)
      `,
      transformStyle: "preserve-3d",
    }}
  >

    {/* Large background number */}
    <span
      aria-hidden="true"
      className="
        absolute
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        select-none
        font-serif
        leading-none
        tracking-[-0.12em]
        text-[#101010]
      "
      style={{
        transform: "translateZ(-80px)",
        fontSize: "clamp(72px, 22vw, 280px)",
      }}
    >
      01
    </span>

    {/* Orbit ring */}
    <div
      aria-hidden="true"
      className="
        absolute
        left-1/2
        top-1/2
        h-[78%]
        w-[78%]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        border
        border-[#242424]
      "
      style={{
        transform: `
          translate(-50%, -50%)
          rotateX(65deg)
          translateZ(-20px)
        `,
      }}
    />

    {/* Second ring */}
    <div
      aria-hidden="true"
      className="
        absolute
        left-1/2
        top-1/2
        h-[66%]
        w-[66%]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        border
        border-dashed
        border-[#3a3324]
        animate-[spin_20s_linear_infinite]
      "
      style={{
        transformStyle: "preserve-3d",
      }}
    />

    {/* Profile image */}
    <div
      className="
        absolute
        left-1/2
        top-1/2
        h-[52%]
        w-[40%]
        -translate-x-1/2
        -translate-y-1/2
        overflow-hidden
        border
        border-[#333]
        bg-[#111]
        grayscale
        transition-all
        duration-700
        hover:grayscale-4
      "
      style={{
        transform: "translate(-50%, -50%) translateZ(60px)",
        transformStyle: "preserve-3d",
      }}
    >
      <img
        src="/images/profile/profile.png"
        alt="Harsh Kumar"
        className="
          h-full
          w-full
          object-cover
          object-center
        "
      />

      {/* Image overlay */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-gradient-to-t
          from-[#050505]/70
          via-transparent
          to-transparent
        "
      />

      {/* Image label */}
      <span className="
        absolute
        bottom-4
        left-4
        text-[8px]
        uppercase
        tracking-[0.25em]
        text-white/60
      ">
        Harsh / 01
      </span>
    </div>

    {/* Top identity */}
    <div
      className="
        absolute
        left-1/2
        top-[5%]
        -translate-x-1/2
        text-center
      "
      style={{
        transform: "translateX(-50%) translateZ(90px)",
      }}
    >
      <p className="text-[9px] uppercase tracking-[0.35em] text-[#737373]">
        Who I am
      </p>

      <div className="mt-3 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-[#333]" />

        <span className="font-mono text-[9px] tracking-[0.2em] text-[#d4a84b]">
          01
        </span>

        <span className="h-px w-8 bg-[#333]" />
      </div>
    </div>

    {/* Left identity */}
    <div
      className="
        absolute
        left-[2%]
        top-[35%]
      "
      style={{
        transform: "translateZ(100px)",
      }}
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-[#d4a84b]" />

        <span className="text-[9px] uppercase tracking-[0.2em] text-[#737373]">
          Problem Solver
        </span>
      </div>

      <p className="mt-2 pl-11 font-serif text-xl text-[#d4d4d4]">
        Think.
      </p>
    </div>

    {/* Right identity */}
    <div
      className="
        absolute
        right-[0%]
        top-[48%]
        text-right
      "
      style={{
        transform: "translateZ(100px)",
      }}
    >
      <div className="flex items-center justify-end gap-3">
        <span className="text-[9px] uppercase tracking-[0.2em] text-[#737373]">
          Developer
        </span>

        <span className="h-px w-8 bg-[#d4a84b]" />
      </div>

      <p className="mt-2 pr-11 font-serif text-xl text-[#d4d4d4]">
        Build.
      </p>
    </div>

    {/* Bottom identity */}
    <div
      className="
        absolute
        bottom-[7%]
        left-1/2
        -translate-x-1/2
        text-center
      "
      style={{
        transform: "translateX(-50%) translateZ(90px)",
      }}
    >
      <p className="font-serif text-2xl tracking-[-0.03em] text-[#f5f5f5]">
        Harsh Kumar
      </p>

      <p className="mt-2 text-[8px] uppercase tracking-[0.25em] text-[#737373]">
        C++ · DSA · React · Node.js
      </p>
    </div>

    {/* Orbit points */}
    <span
      aria-hidden="true"
      className="
        absolute
        left-[14%]
        top-[19%]
        h-1.5
        w-1.5
        rounded-full
        bg-[#d4a84b]
        shadow-[0_0_18px_rgba(212,168,75,0.7)]
      "
      style={{
        transform: "translateZ(50px)",
      }}
    />

    <span
      aria-hidden="true"
      className="
        absolute
        bottom-[20%]
        right-[13%]
        h-1
        w-1
        rounded-full
        bg-[#737373]
      "
      style={{
        transform: "translateZ(40px)",
      }}
    />

    {/* Connecting lines */}
    <span
      aria-hidden="true"
      className="
        absolute
        left-[13%]
        top-[21%]
        h-px
        w-[90px]
        origin-left
        rotate-[35deg]
        bg-[#242424]
      "
    />

    <span
      aria-hidden="true"
      className="
        absolute
        bottom-[22%]
        right-[13%]
        h-px
        w-[80px]
        origin-right
        -rotate-[30deg]
        bg-[#242424]
      "
    />

  </div>

  {/* Coordinate / instruction */}
  <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
    <span className="whitespace-nowrap font-mono text-[8px] tracking-[0.25em] text-[#303030]">
      MOVE TO EXPLORE
    </span>
  </div>
</div>
        </div>

        {/* Divider */}
        <div className="my-28 h-px bg-[#242424]" />

        {/* What I do */}
        <div className="grid gap-16 lg:grid-cols-[280px_1fr]">

          {/* Label */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#737373]">
              02 — What I do
            </p>

            <span className="mt-4 block text-[9px] uppercase tracking-[0.2em] text-[#404040]">
              Areas of focus
            </span>
          </div>

          {/* Content */}
          <div>

            <h3 className="max-w-4xl font-serif text-5xl leading-[0.9] tracking-[-0.045em] text-[#f5f5f5] sm:text-6xl lg:text-7xl">
              I build things
              <br />
              that <span className="text-[#737373]">solve problems.</span>
            </h3>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#737373]">
              I work across programming, web development, and
              problem-solving. My goal is not just to make something
              work, but to understand why it works and how it can be
              made better.
            </p>

            {/* Focus areas */}
            <div className="mt-16 border-t border-[#242424]">
              {focusAreas.map((item) => (
                <div
                  key={item.number}
                  className="
                    group
                    relative
                    grid
                    gap-5
                    border-b
                    border-[#242424]
                    py-7
                    transition-all
                    duration-500
                    hover:px-4
                    sm:grid-cols-[60px_220px_1fr]
                    sm:items-center
                  "
                >
                  {/* Number */}
                  <span className="font-mono text-[9px] tracking-[0.2em] text-[#404040] group-hover:text-[#d4a84b]">
                    {item.number}
                  </span>

                  {/* Title */}
                  <h4 className="font-serif text-2xl tracking-[-0.02em] text-[#d4d4d4] transition-colors duration-300 group-hover:text-[#f5f5f5]">
                    {item.title}
                  </h4>

                  {/* Description */}
                  <p className="max-w-md text-sm leading-6 text-[#737373]">
                    {item.text}
                  </p>

                  {/* Arrow */}
                  <span className="absolute right-2 top-1/2 hidden -translate-y-1/2 text-[#404040] transition-all duration-300 group-hover:right-0 group-hover:text-[#d4a84b] sm:block">
                    ↗
                  </span>

                  {/* Gold line */}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-[#d4a84b] transition-all duration-500 group-hover:w-16" />
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-[#242424] pt-8 sm:flex-row sm:items-end">

          <p className="max-w-md font-serif text-3xl leading-tight tracking-[-0.03em] text-[#d4d4d4]">
            Learn continuously.
            <br />
            Build intentionally.
          </p>

          <span className="text-[9px] uppercase tracking-[0.25em] text-[#404040]">
            Always becoming a better developer
          </span>

        </div>

      </div>
    </section>
  );
};

export default About;