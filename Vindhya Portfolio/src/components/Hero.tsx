import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Code, Cpu, GitBranch } from "lucide-react";

const Hero = ({ scroll }: { scroll: any }) => {
  const [currentCommand, setCurrentCommand] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const commands = [
    { cmd: "whoami", output: "Vindhya - Developer" },
    {
      cmd: "ls skills/",
      output:
        "React.js  Next.js  Node.js  Express.js  MongoDB  JavaScript  Tailwind CSS",
    },
    {
      cmd: "cat passion.txt",
      output: "Building scalable web applications & solving complex problems",
    },
    {
      cmd: "git status",
      output: "Ready to collaborate on your next project ✨",
    },
  ];

  const codeSnippets = [
    "const developer = new Vindhya();",
    "developer.skills.push('Innovation');",
    "developer.build('amazing-projects');",
    "// Always learning, always growing",
  ];

  // Typing effect
  useEffect(() => {
    const currentCmd = commands[currentCommand];
    if (!currentCmd) return;

    const fullText = `$ ${currentCmd.cmd}\n${currentCmd.output}`;
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setCurrentCommand((prev) => (prev + 1) % commands.length);
        }, 2000);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentCommand]);

  // Blinking cursor
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  const handleScrollTo = (id: string) => {
    if (scroll) {
      const el = scroll.el.querySelector(id);
      if (el) {
        scroll.scrollTo(el, {
          offset: -100,
          duration: 700,
          easing: [0.25, 0, 0.35, 1],
        });
      }
    }
  };

  return (
    <section
      id="home"
      data-scroll-section
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      {/* Background Grid & Symbols */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-green-400/10 font-mono text-xs md:text-sm"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
              animation: `float ${8 + Math.random() * 4}s ease-in-out infinite ${i * 0.5}s`,
            }}
          >
            {["</>", "{}", "()", "=>", "[]", "function"][i]}
          </div>
        ))}
      </div>

      <div
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10"
        data-scroll
        data-scroll-speed="0.2"
      >
        {/* Left: Terminal */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 order-2 lg:order-1">
          {/* Terminal Window */}
          <div className="bg-slate-900/90 backdrop-blur border border-green-400/20 rounded-xl overflow-hidden shadow-2xl shadow-green-400/10 hover:shadow-green-400/20 transition-all duration-300">
            <div className="flex items-center justify-between bg-slate-800/50 p-4 border-b border-green-400/20">
              <div className="flex items-center gap-3">
                <Terminal className="w-4 h-4 text-green-400" />
                <span className="text-green-400 font-mono text-sm">
                  vindhya@dev:~
                </span>
                <div className="flex items-center gap-1 ml-4">
                  <GitBranch className="w-3 h-3 text-cyan-400" />
                  <span className="text-cyan-400 font-mono text-xs">main</span>
                </div>
              </div>
            </div>

            <div className="p-6 h-52 overflow-auto">
              <pre className="text-green-400 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                {displayText}
                <span
                  className={`inline-block w-2 h-5 bg-green-400 align-middle ${
                    showCursor ? "opacity-100" : "opacity-0"
                  } transition-opacity duration-100`}
                />
              </pre>
            </div>
          </div>

          {/* Status Bar */}
          <div className="bg-slate-800/30 backdrop-blur border border-cyan-400/20 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 font-mono">ONLINE</span>
                </div>
                <div className="text-cyan-400 font-mono flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" /> CPU: Optimized
                </div>
              </div>
              <div className="text-purple-400 font-mono flex items-center gap-1.5">
                <Code className="w-4 h-4" /> Ready to code
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              className="bg-gradient-to-r from-green-400 to-cyan-400 text-slate-900 font-mono font-bold px-6 py-3 rounded-lg flex-1"
              onClick={() => handleScrollTo("#contact")}
            >
              ./execute-collaboration
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="border-purple-400/30 text-purple-400 font-mono px-6 py-3 rounded-lg flex-1"
              onClick={() => handleScrollTo("#projects")}
            >
              ./view-projects
            </Button>
          </div>
        </div>

        {/* Right: Content */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 order-1 lg:order-2">
          <p className="mb-1 mt-2 text-xs uppercase tracking-widest text-cyan-400 font-mono">
            [ROLE] Developer • Innovator • Problem Solver
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Hello, I'm{" "}
            <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Vindhya
            </span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-prose mb-8">
            Passionate developer building scalable web apps, eager to learn,
            solve problems, and create meaningful software through
            collaboration.
          </p>

          {/* Code Snippets */}
          <div className="bg-slate-900/50 backdrop-blur border border-purple-400/20 rounded-lg p-4 font-mono text-sm">
            {codeSnippets.map((snippet, index) => (
              <div key={index} className="text-slate-400 px-2 py-1 rounded">
                <span className="text-slate-600 mr-3 text-xs">
                  {String(index + 1).padStart(2, "0")}│
                </span>
                <span>{snippet}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
