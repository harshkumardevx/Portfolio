import { useRef, useState } from "react";
import { projects } from "../../data/projects";

const ProjectItem = ({ project }) => {
  const itemRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = itemRef.current?.getBoundingClientRect();

    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPosition({
      x: (x / rect.width - 0.5) * 12,
      y: (y / rect.height - 0.5) * 12,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <article
      ref={itemRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative border-b border-[#242424] py-12 sm:py-16 lg:py-20"
    >
      <div className="mb-8 flex items-center justify-between lg:mb-0">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#404040]">
          {project.number}
        </span>

        <span className="text-[10px] uppercase tracking-[0.2em] text-[#404040] lg:hidden">
          {project.type}
        </span>
      </div>

      {/* Main layout */}
      <div
        className="
          relative
          grid
          gap-12
          lg:grid-cols-[1fr_420px]
          lg:gap-16
          xl:grid-cols-[1fr_460px]
          xl:gap-20
        "
      >
        {/* Content */}
        <div className="relative z-10 lg:py-4">
          <div className="flex items-start gap-5">
            <h3
              className="
                max-w-3xl
                font-serif
                text-5xl
                leading-[0.9]
                tracking-[-0.045em]
                text-[#f5f5f5]
                transition-transform
                duration-500
                ease-out
                group-hover:translate-x-2
                sm:text-6xl
                lg:text-7xl
                xl:text-8xl
              "
            >
              {project.title}
            </h3>

            <span className="mt-3 hidden text-[10px] uppercase tracking-[0.2em] text-[#737373] lg:block">
              {project.type}
            </span>
          </div>

          <p className="mt-8 max-w-xl text-sm leading-7 text-[#737373] sm:text-base">
            {project.description}
          </p>

          {/* Tech */}
          <div className="mt-8 flex max-w-2xl flex-wrap gap-x-6 gap-y-3">
            {project.tech.map((item, techIndex) => (
              <span
                key={item}
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.18em]
                  text-[#737373]
                  transition-colors
                  duration-300
                  group-hover:text-[#a3a3a3]
                "
              >
                {String(techIndex + 1).padStart(2, "0")} {item}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-10 flex items-center gap-7">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#a3a3a3]"
            >
              <span className="transition-colors duration-300 group-hover/link:text-[#d4a84b]">
                Live
              </span>

              <span className="transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 group-hover/link:text-[#d4a84b]">
                ↗
              </span>
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#a3a3a3]"
            >
              <span className="transition-colors duration-300 group-hover/link:text-[#d4a84b]">
                GitHub
              </span>

              <span className="transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 group-hover/link:text-[#d4a84b]">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* Large Preview */}
        <div
  className="
    group/preview
    relative
    aspect-video
    w-full
    overflow-hidden
    border
    border-[#242424]
    bg-[#080808]
  "
>
          {/* Image */}
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                grayscale
                opacity-60
                transition-all
                duration-700
                ease-out
                group-hover:scale-105
                group-hover:opacity-100
                group-hover:grayscale-0
              "
              style={{
                transform: `
                  translate(${position.x}px, ${position.y}px)
                  scale(1.03)
                `,
              }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-7xl text-[#181818]">
                {project.number}
              </span>
            </div>
          )}

          {/* Dark overlay */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-[#050505]/90
              via-[#050505]/10
              to-transparent
            "
          />

          {/* Top metadata */}
          <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#737373]">
              Project / {project.number}
            </span>
          </div>

          {/* Bottom */}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <p className="mt-1 font-serif text-xl text-[#d4d4d4]">
                {project.title}
              </p>
          </div>

          {/* Hover border */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              border
              border-transparent
              transition-all
              duration-500
              group-hover/preview:border-[#4a3920]
            "
          />
        </div>
      </div>

      {/* Hover indicator */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block">
        <span className="block h-2 w-2 scale-0 rounded-full bg-[#d4a84b] shadow-[0_0_15px_rgba(212,168,75,0.5)] transition-transform duration-500 group-hover:scale-100" />
      </div>
    </article>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0a0a0b] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#d4a84b]" />

            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#737373]">
              Projects
            </p>
          </div>

          <span className="font-mono text-xs tracking-[0.25em] text-[#404040]">
            04 / 06
          </span>
        </div>

        {/* Intro */}
        <div className="mb-24 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">

          <h2 className="font-serif text-6xl leading-[0.88] tracking-tighter text-[#f5f5f5] sm:text-7xl lg:text-[100px]">
            Things I've
            <br />
            <span className="text-[#737373]">built.</span>
          </h2>

          <p className="max-w-sm text-sm leading-7 text-[#737373] lg:pb-2">
            A selection of projects built while exploring development,
            problem-solving, and real-world product ideas.
          </p>
        </div>

        {/* Projects */}
        <div className="border-t border-[#242424]">
          {projects.map((project) => (
            <ProjectItem
              key={project.number}
              project={project}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row">
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">
            Selected projects
          </span>

          <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">
            More coming soon
          </span>
        </div>

      </div>
    </section>
  );
};

export default Projects;