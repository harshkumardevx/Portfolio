import { useRef, useState } from "react";
import { contactLinks } from "../../data/contact";

const Contact = () => {
  const sectionRef = useRef(null);

  const [mouse, setMouse] = useState({
    x: 50,
    y: 50,
  });

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();

    if (!rect) return;

    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#0a0a0b] py-28 sm:py-36 lg:py-44"
    >
      {/* Mouse spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-[background] duration-300"
        style={{
          background: `radial-gradient(
            500px circle at ${mouse.x}% ${mouse.y}%,
            rgba(212,168,75,0.055),
            transparent 70%
          )`,
        }}
      />

      {/* Fine grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.025]
          [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)]
          bg-size-[100px_100px]
        "
      />

      {/* Giant background typography */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-11.25
          left-1/2
          -translate-x-1/2
          select-none
          whitespace-nowrap
          font-serif
          text-[170px]
          leading-none
          tracking-[-0.08em]
          text-[#0a0a0a]
          sm:text-[240px]
          lg:text-[340px]
        "
      >
        TALK
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#d4a84b]" />

            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#737373]">
              Contact
            </p>
          </div>

          <span className="font-mono text-xs tracking-[0.25em] text-[#404040]">
            06 / 06
          </span>
        </div>

        {/* Main statement */}
        <div className="max-w-6xl">

          <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-[#737373]">
            Have an idea?
          </p>

          <h2 className="font-serif text-6xl leading-[0.84] tracking-[-0.055em] text-[#f5f5f5] sm:text-7xl lg:text-[115px]">
            Let's build
            <br />
            <span className="text-[#737373]">something meaningful.</span>
          </h2>

        </div>

        {/* Availability */}
        <div className="mt-12 flex items-center gap-4">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#d4a84b] opacity-40" />
            <span className="relative h-2 w-2 rounded-full bg-[#d4a84b]" />
          </span>

          <p className="text-[9px] uppercase tracking-[0.22em] text-[#737373]">
            Currently open to opportunities & collaborations
          </p>
        </div>

        {/* Email */}
        <div className="mt-28 border-y border-[#242424] py-10 sm:py-14">

          <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#404040]">
            Send me a message
          </p>

          <a
            href="mailto:yourmail@gmail.com"
            className="group inline-block"
          >
            <span
              className="
                block
                break-all
                font-serif
                text-3xl
                leading-none
                tracking-[-0.035em]
                text-[#d4d4d4]
                transition-all
                duration-500
                group-hover:text-[#f5f5f5]
                sm:text-5xl
                lg:text-7xl
              "
            >
              harshkumar.devx@gmail.com
            </span>

            <span className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#737373] transition-colors duration-300 group-hover:text-[#d4a84b]">
              Start a conversation

              <span className="transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1">
                ↗
              </span>
            </span>
          </a>
        </div>

        {/* Links */}
        <div className="mt-16 grid lg:grid-cols-[1fr_2fr]">

          {/* Label */}
          <div className="mb-8 lg:mb-0">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#404040]">
              Elsewhere
            </p>
          </div>

          {/* Link list */}
          <div className="border-t border-[#242424]">
            {contactLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target={
                  link.href.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="
                  group
                  relative
                  flex
                  items-center
                  justify-between
                  border-b
                  border-[#242424]
                  py-6
                  transition-all
                  duration-300
                  hover:px-3
                "
              >
                <div className="flex items-center gap-6">

                  <span className="font-mono text-[10px] text-[#404040]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#737373] transition-colors duration-300 group-hover:text-[#d4a84b]">
                    {link.label}
                  </span>

                </div>

                <div className="flex items-center gap-5">

                  <span className="text-sm text-[#a3a3a3] transition-colors duration-300 group-hover:text-[#f5f5f5]">
                    {link.value}
                  </span>

                  <span className="text-sm text-[#404040] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#d4a84b]">
                    ↗
                  </span>

                </div>

                {/* Hover line */}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#d4a84b] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 flex flex-col items-start justify-between gap-8 border-b border-[#242424] pb-16 sm:flex-row sm:items-end">

          <div>
            <p className="font-serif text-3xl tracking-[-0.03em] text-[#f5f5f5]">
              Good work starts
              <br />
              with a conversation.
            </p>
          </div>

          <div className="flex gap-3">

            <a
              href="mailto:yourmail@gmail.com"
              className="
                group
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-[#e8e3e3]
                px-7
                py-3.5
                text-sm
                font-medium
                text-[#111]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-white
              "
            >
              Say Hello

              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-3
                rounded-full
                border
                border-[#2b2b2b]
                px-7
                py-3.5
                text-sm
                text-[#a3a3a3]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#4a3920]
                hover:text-[#d4a84b]
              "
            >
              Resume
              <span>↓</span>
            </a>

          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row">

          <span className="text-[10px] uppercase tracking-[0.2em] text-[#404040]">
            Harsh Kumar · Software Developer
          </span>

          <span className="text-[10px] uppercase tracking-[0.2em] text-[#404040]">
            © {new Date().getFullYear()} · India
          </span>

        </div>

      </div>
    </section>
  );
};

export default Contact;