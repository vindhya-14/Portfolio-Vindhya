import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Confetti from "react-confetti";

interface LoaderProps {
  onComplete?: () => void;
}

const quotes = [
  "Dream big, start small, act now.",
  "Innovation is our heartbeat.",
  "Crafting worlds, one pixel at a time.",
  "Designed for dreamers and doers.",
  "Making magic, one click at a time.",
  "Loading possibilities just for you.",
  "Building your journey step by step.",
];

const Loader = ({ onComplete }: LoaderProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  const [currentQuote, setCurrentQuote] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 2800);

    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        setShowConfetti(true);
        gsap.to(rootRef.current, {
          scale: 0.95,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    tl.from(titleRef.current, {
      y: 40,
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      ease: "back.out(1.7)",
    })
      .from(
        subtitleRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.3"
      )
      .fromTo(
        barRef.current,
        { width: "0%" },
        {
          width: "100%",
          duration: 2.4,
          ease: "sine.inOut",
        },
        "-=0.2"
      )
      .to(
        pctRef.current,
        {
          innerText: 100,
          duration: 2.4,
          snap: { innerText: 1 },
          onUpdate: function () {
            if (pctRef.current) {
              const val = parseInt(pctRef.current.innerText, 10);
              pctRef.current.innerText = `Loading... ${val}%`;
            }
          },
        },
        0
      )
      .to(
        barRef.current,
        {
          boxShadow: "0 0 25px rgba(156, 163, 255, 0.9)",
          duration: 0.4,
          repeat: 3,
          yoyo: true,
        },
        "-=1.6"
      );

    // Floating particles animation (y + scale)
    gsap.to(particlesRef.current?.children, {
      y: "random(-25, 25)",
      x: "random(-25, 25)",
      scale: "random(0.9, 1.1)",
      repeat: -1,
      yoyo: true,
      duration: "random(5, 9)",
      ease: "sine.inOut",
      stagger: 0.15,
    });

    return () => clearInterval(quoteInterval);
  }, [onComplete]);

  return (
    <>
      {showConfetti && <Confetti numberOfPieces={300} recycle={false} />}
      <div
        ref={rootRef}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden"
        aria-label="Loading content"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pctRef.current?.innerText ? parseInt(pctRef.current.innerText) : 0}
      >
        {/* Glass UI Box */}
        <section
          aria-live="polite"
          className="relative w-[min(520px,90vw)] text-center px-6 py-8 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 shadow-lg"
        >
          {/* Title */}
          <h1
            ref={titleRef}
            className="mb-3 text-5xl md:text-6xl font-extrabold tracking-tight select-none"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500 animate-gradient-x">
              Vindhya
            </span>
          </h1>


          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="mb-6 text-md text-gray-300 font-light select-none"
          >
            Crafting your experience...
          </p>

          {/* Progress bar */}
          <div
            className="relative h-3 w-full overflow-hidden rounded-full bg-gray-700/40"
            aria-hidden="true"
          >
            <div
              ref={barRef}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse shadow-lg"
              style={{ boxShadow: "0 0 12px rgba(156, 163, 255, 0.8)" }}
            />
            <div
              className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white drop-shadow-lg select-none pointer-events-none"
            >
              <span ref={pctRef}>Loading... 0%</span>
            </div>
          </div>

          {/* Rotating quotes */}
          <p className="mt-6 text-base text-indigo-300 font-mono h-6 transition-opacity duration-500 ease-in-out select-none">
            {quotes[currentQuote]}
          </p>

          {/* Mascot spot */}
          <div className="absolute bottom-3 right-4 opacity-70" aria-hidden="true">
            {/* Replace with animated SVG or Lottie */}
            <span role="img" aria-label="Sparkles mascot" className="text-4xl">
              ✨
            </span>
          </div>
        </section>

        {/* Background particles */}
        <div
          ref={particlesRef}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {[...Array(18)].map((_, i) => {
            // Gradient shades variation
            const colors = [
              "rgba(139, 92, 246, 0.25)", // Purple
              "rgba(236, 72, 153, 0.25)", // Pink
              "rgba(99, 102, 241, 0.25)", // Indigo
            ];
            const color = colors[i % colors.length];
            return (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${Math.random() * 80 + 20}px`,
                  height: `${Math.random() * 80 + 20}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  filter: "blur(20px)",
                  backgroundColor: color,
                }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Loader;
