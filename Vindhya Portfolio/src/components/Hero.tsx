import { Button } from "@/components/ui/button";
import { ArrowRight } from "phosphor-react";

const Hero = () => {
  return (
    <section
      id="home"
      data-scroll-section
      className="relative pt-28 md:pt-36"
      aria-label="Hero section introduction"
    >
      <div className="mx-auto grid w-full max-w-full px-6 md:px-12 items-center gap-10 md:grid-cols-2">
        {/* Text Content */}
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
            Developer • Builder • Problem Solver
          </p>
          <h1 className="reveal text-4xl font-extrabold leading-tight md:text-6xl">
            Hi, I'm{" "}
            <span className="neon-gradient-text typewriter" aria-label="Vindhya">
              Vindhya
            </span>
          </h1>

          <p className="reveal mt-4 max-w-prose text-muted-foreground text-lg md:text-xl leading-relaxed">
            Developer passionate about building scalable web apps. Always eager
            to learn, solve problems, and work with others to create meaningful
            software.
          </p>

          <div className="reveal mt-6 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <a
                href="#projects"
                className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-500 rounded"
                aria-label="View Projects section"
              >
                View Projects <ArrowRight weight="bold" />
              </a>
            </Button>
            <Button asChild variant="neon" size="lg">
              <a
                href="#contact"
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-500 rounded"
                aria-label="Contact Me section"
              >
                Contact Me
              </a>
            </Button>
          </div>
        </div>

        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl glow-frame glass-card">
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--neon-2)/0.25)] to-[hsl(var(--neon-3)/0.15)] pointer-events-none" />

          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[hsl(var(--neon-2)/0.35)] blur-2xl animate-float pointer-events-none" />
          <div className="absolute -right-6 bottom-6 h-28 w-28 rounded-full bg-[hsl(var(--neon-3)/0.4)] blur-xl animate-float pointer-events-none" />

          <img
            src="https://img.freepik.com/premium-photo/female-developer-background_665280-9650.jpg"
            alt="Female developer coding on laptop"
            className="absolute inset-0 h-full w-full object-cover rounded-2xl"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
