import { Code, BracketsAngle, Database, Cloud } from "phosphor-react";

const skills = [
  { icon: Code, label: "JavaScript" },
  { icon: Code, label: "TypeScript" },
  { icon: BracketsAngle, label: "React" },
  { icon: BracketsAngle, label: "Next.js" },
  { icon: Code, label: "Node.js" },
  { icon: Code, label: "Express.js" },
  { icon: Database, label: "MongoDB" },
  { icon: Code, label: "HTML" },
  { icon: Code, label: "CSS" },
  { icon: Code, label: "Tailwind CSS" },
  { icon: Code, label: "Bootstrap" },
  { icon: Code, label: "Redux" },
  { icon: Code, label: "Python" },
  { icon: Database, label: "Redis" },
  { icon: Code, label: "C++" },
  { icon: Code, label: "Java" },
  { icon: Code, label: "Git" },
  { icon: Code, label: "GitHub" },
  { icon: Code, label: "VS Code" },
  { icon: Code, label: "Figma" },
  { icon: Cloud, label: "OpenAI" },
];

const About = () => {
  return (
    <section
      id="about"
      data-scroll-section
      className="relative py-20 md:py-28 bg-gradient-to-br from-gray-900 to-gray-800"
    >
      <div className="mx-auto max-w-[1080px] px-6">
        <div className="grid items-center gap-12 md:grid-cols-[280px,1fr]">
          {/* Profile Circle */}
          <div
            aria-label="Profile initial"
            className="glass-card glow-frame flex aspect-square items-center justify-center rounded-2xl shadow-lg transition-transform hover:scale-105 duration-300"
          >
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-b from-[hsl(var(--neon-3))] to-[hsl(var(--neon-2))] shadow-[var(--shadow-neon)] text-white text-5xl font-extrabold select-none">
              V
            </div>
          </div>

          {/* About Text & Skills */}
          <div>
            <h2 className="text-3xl font-extrabold text-white md:text-4xl tracking-wide mb-6">
              About Me
            </h2>
            <p className="max-w-prose text-gray-300 leading-relaxed text-lg md:text-xl">
              I’m a passionate full-stack developer turning complex challenges
              into elegant, user-friendly solutions. With a focus on innovation
              and detail, I build seamless, impactful applications. Always
              learning and growing, I love exploring new technologies and
              creating projects that make a difference.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {skills.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="glass-card flex cursor-default items-center gap-3 rounded-xl bg-white/10 px-5 py-3 text-white shadow-md transition hover:bg-white/20 hover:shadow-lg hover:scale-105 hover:animate-pulse"
                >
                  <Icon size={22} className="text-neon" />
                  <span className="text-base font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
