import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import aiImg from "./assets/ai.jpeg";
import matchImg from "./assets/match.jpg";
import taskImg from "./assets/task.jpeg";
import apiImg from "./assets/api.jpeg";
import learnifyImg from "./assets/learnify.jpg";
import bondifyImg from "./assets/bondify.jpeg";
import quoteImg from "./assets/quote.jpg";
import namesparkImg from "./assets/teamname.jpeg";
import solarImg from "./assets/3d.jpeg";
import youtubeImg from "./assets/youtube-logo.jpg";

const projects = [
  {
    title: "AI Code Reviewer",
    desc: "AI-powered code review tool reducing manual review time by 60%. Scalable UI for high-volume code submissions.",
    tags: ["React", "Tailwind CSS", "Node.js", "Gemini API"],
    url: "https://ai-code-reviewer-1-0rc3.onrender.com/",
    code: "https://github.com/vindhya-14/AI-Code-Reviewer",
    image: aiImg,
  },
  {
    title: "MatchPulse",
    desc: "Real-time football stats app with interactive visualizations. Optimized for fast load and mobile.",
    tags: ["React", "Node.js", "API-Football", "Chart.js", "Leaflet.js"],
    url: "https://matchpulse-1.onrender.com/",
    code: "https://github.com/vindhya-14/MatchPulse",
    image: matchImg,
  },
  {
    title: "Task Manager",
    desc: "CRUD task manager with real-time filtering and statistics. Supports MongoDB and JSON backends.",
    tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    url: "https://task-manager-1-me06.onrender.com",
    code: "https://github.com/vindhya-14/Task-Manager",
    image: taskImg,
  },
  {
    title: "Subscription Tracker API",
    desc: "Secure REST API with JWT auth and bot protection. Automated email notifications included.",
    tags: ["Node.js", "Express.js", "MongoDB", "JWT", "Nodemailer"],
    url: null,
    code: "https://github.com/vindhya-14/subscription-tracker-api",
    image: apiImg,
  },
  {
    title: "Learnify",
    desc: "AI-powered platform turning topics into interactive lessons and quizzes with personalized learning.",
    tags: ["React", "TypeScript", "Gemini API"],
    url: "https://learnify-rouge.vercel.app/",
    code: "https://github.com/vindhya-14/Learnify",
    image: learnifyImg,
  },
  {
    title: "Bondify",
    desc: "Interactive quiz celebrating sibling bonds during Raksha Bandhan with fun, nostalgia, and personalized results.",
    tags: ["React", "TypeScript", "Gemini API"],
    url: "https://bondify-three.vercel.app/",
    code: "https://github.com/vindhya-14/Bondify",
    image: bondifyImg,
  },
  {
    title: "QuoteBoard",
    desc: "Digital journal to collect and share inspirational quotes with a beautiful design.",
    tags: ["React", "Tailwind CSS"],
    url: "https://quote-board-ruddy.vercel.app/",
    code: "https://github.com/vindhya-14/QuoteBoard",
    image: quoteImg,
  },
  {
    title: "NameSpark",
    desc: "AI-powered team name generator crafting unique, creative names with customizable styles.",
    tags: ["React", "TypeScript", "Gemini API"],
    url: "https://namespark-1.onrender.com/",
    code: "https://github.com/vindhya-14/NameSpark",
    image: namesparkImg,
  },
  {
    title: "3D Solar System",
    desc: "Interactive 3D solar system simulation with adjustable speeds, themes, tooltips, and camera zoom.",
    tags: ["Three.js", "React"],
    url: "https://threed-solar-system.onrender.com/",
    code: "https://github.com/vindhya-14/3D-Solar-System",
    image: solarImg,
  },
  {
    title: "YouTube Clone",
    desc: "Responsive YouTube clone fetching videos using YouTube Data API.",
    tags: ["React"],
    url: "https://vinyoutube.netlify.app/",
    code: "https://github.com/vindhya-14/Youtube-clone",
    image: youtubeImg,
  },
];


const Projects = () => {
  return (
    <section id="projects" data-scroll-section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-10 text-2xl font-bold md:text-4xl">Projects</h2>

        {/* Grid Layout for 3 per row */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="glass-card glow-frame group h-full rounded-2xl p-5 transition-transform hover:-translate-y-1 hover:shadow-neon"
            >
              {/* Project Image / Thumbnail */}
              <img
                src={p.image}
                alt={p.title}
                className="aspect-video w-full rounded-xl object-cover"
              />

              {/* Title */}
              <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>

              {/* Description */}
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>

              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-2 py-1 text-xs text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-5 flex gap-3">
                <Button asChild variant="neon" size="sm">
                  <a href={p.code} target="_blank" rel="noopener noreferrer">
                    Code
                  </a>
                </Button>
                {p.url && (
                  <Button asChild variant="hero" size="sm">
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      Live
                    </a>
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
