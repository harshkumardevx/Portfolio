import { useState } from "react";
import { skills } from "../../data/skills";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const activeSkill = skills[activeCategory];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0a0a0b] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#d4a84b]" />

            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#737373]">
              Skills
            </p>
          </div>

          <span className="font-mono text-xs tracking-[0.25em] text-[#404040]">
            03 / 06
          </span>
        </div>

        {/* Intro */}
        <div className="mb-24 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
          <h2 className="max-w-4xl font-serif text-6xl leading-[0.88] tracking-tighter text-[#f5f5f5] sm:text-7xl lg:text-[100px]">
            Built from
            <br />
            <span className="text-[#737373]">different layers.</span>
          </h2>

          <p className="max-w-sm text-sm leading-7 text-[#737373] lg:pb-2">
            My toolkit is a combination of programming fundamentals,
            modern web technologies, and the tools I use to turn ideas
            into working products.
          </p>
        </div>

        {/* Main System */}
        <div className="border-y border-[#242424]">

          <div className="grid lg:grid-cols-[280px_1fr]">

            {/* Categories */}
            <div className="border-b border-[#242424] lg:border-b-0 lg:border-r">
              {skills.map((skill, index) => {
                const isActive = activeCategory === index;

                return (
                  <button
                    key={skill.category}
                    type="button"
                    onMouseEnter={() => setActiveCategory(index)}
                    onFocus={() => setActiveCategory(index)}
                    onClick={() => setActiveCategory(index)}
                    className={`group relative flex w-full items-center justify-between border-b border-[#242424] px-0 py-7 text-left transition-all duration-300 last:border-b-0 lg:px-8 ${
                      isActive ? "text-[#f5f5f5]" : "text-[#737373]"
                    }`}
                  >
                    {/* Active line */}
                    <span
                      className={`absolute left-0 top-0 h-full w-px bg-[#d4a84b] transition-all duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <div className="flex items-center gap-5">
                      <span
                        className={`font-mono text-[10px] tracking-[0.15em] transition-colors duration-300 ${
                          isActive
                            ? "text-[#d4a84b]"
                            : "text-[#404040]"
                        }`}
                      >
                        {skill.category}
                      </span>

                      <span
                        className={`text-sm uppercase tracking-[0.18em] transition-all duration-300 ${
                          isActive
                            ? "translate-x-1 text-[#f5f5f5]"
                            : "text-[#737373]"
                        }`}
                      >
                        {skill.title}
                      </span>
                    </div>

                    <span
                      className={`mr-2 text-xs transition-all duration-300 lg:mr-0 ${
                        isActive
                          ? "translate-x-0 text-[#d4a84b] opacity-100"
                          : "-translate-x-2 opacity-0"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="relative min-h-125 overflow-hidden px-6 py-12 sm:px-10 lg:px-16 lg:py-16">

              {/* Background number */}
              <span className="pointer-events-none absolute -right-4 -top-16 select-none font-serif text-[280px] leading-none text-[#121212] sm:text-[360px]">
                {activeSkill.category}
              </span>

              <div className="relative z-10">

                {/* Small label */}
                <div className="mb-16 flex items-center gap-4">
                  <span className="h-px w-8 bg-[#d4a84b]" />

                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#737373]">
                    Currently exploring
                  </span>
                </div>

                {/* Category title */}
                <div className="mb-12">
                  <h3
                    key={activeSkill.title}
                    className="animate-[slideUp_0.45s_ease-out] font-serif text-5xl tracking-[-0.04em] text-[#f5f5f5] sm:text-6xl lg:text-7xl"
                  >
                    {activeSkill.title}
                  </h3>

                  <p
                    key={`${activeSkill.title}-description`}
                    className="mt-5 max-w-md text-sm leading-7 text-[#737373]"
                  >
                    {activeSkill.description}
                  </p>
                </div>

                {/* Skills */}
                <div className="grid border-t border-[#242424] sm:grid-cols-2">
                  {activeSkill.items.map((item, index) => (
                    <div
                      key={item}
                      className="group flex items-center gap-5 border-b border-[#242424] py-5 sm:px-4 first:sm:pl-0"
                    >
                      <span className="font-mono text-[10px] text-[#404040] transition-colors duration-300 group-hover:text-[#d4a84b]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-sm text-[#a3a3a3] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#f5f5f5]">
                        {item}
                      </span>

                      <span className="ml-auto text-xs text-[#303030] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#d4a84b]">
                        ↗
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row">
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">
            A skill in progress
          </span>

          <span className="text-[9px] uppercase tracking-[0.2em] text-[#404040]">
            Always learning · Always building
          </span>
        </div>

      </div>
    </section>
  );
};

export default Skills;