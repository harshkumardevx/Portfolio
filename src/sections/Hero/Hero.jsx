import ParticleBackground from "../../components/common/ParticleBackground";
import Hero3D from "../../components/common/Hero3D";
import ScrambleText from "../../components/common/ScrambleText";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Particles */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <ParticleBackground />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-16 lg:px-8">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* Location */}
            <ScrambleText
              text="India"
              className="mb-3 block text-xs font-medium uppercase tracking-[0.3em] text-[#737373]"
            />

            <p className="mb-8 max-w-xl text-[10px] font-medium uppercase leading-4 tracking-[0.28em] text-[#666]">
              <ScrambleText text="Software Developer · Web Developer" />
              <br />
              <ScrambleText text="C++ · DSA · React · Node.js" />
              <br />
              <ScrambleText text="Building Real-World Digital Experiences" />
            </p>

            {/* Name */}
            <h1 className="font-serif text-5xl leading-[0.85] tracking-[-0.04em] text-[#f5f5f5] sm:text-6xl lg:text-[90px]">
              Harsh
              <br />
              <span className="text-[#8f8f8f]">Kumar</span>
            </h1>

            {/* Intro */}
            <p className="mt-10 max-w-2xl text-xl leading-8 text-[#737373]">
              I build thoughtful digital experiences where problem-solving,
              design, and technology come together.
            </p>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#737373]">
              B.Tech CSE student focused on DSA, modern web development, and
              building practical projects that solve real problems.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-[#e8e3e3] px-7 py-3 text-sm font-medium text-[#111] transition-all duration-300 hover:bg-white hover:-translate-y-1"
              >
                View work
              </a>

              <a
                href="#contact"
                className="rounded-full border border-[#b8862c] px-7 py-3 text-sm font-medium text-[#d4a84b] transition-all duration-300 hover:bg-[#ddae57] hover:text-[#111]"
              >
                Get in touch
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#2b2b2b] px-7 py-3 text-sm font-medium text-[#d4d4d4] transition-all duration-300 hover:border-[#b8862c]"
              >
                Resume
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden z-10 h-140 lg:flex">
            <Hero3D />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
