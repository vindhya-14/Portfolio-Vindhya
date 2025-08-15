import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import Particles from "@/components/Particles";
import { useLocomotiveScroll } from "@/hooks/useLocomotive";

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const containerRef = useRef<HTMLDivElement>(null);
  const scroll = useLocomotiveScroll(containerRef);

  // Animate content on load
  useEffect(() => {
    if (loaded) {
      gsap.from(".reveal", {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  }, [loaded]);

  // Scroll to top on load
  useEffect(() => {
    if (scroll && loaded) {
      scroll.scrollTo(0, { duration: 0, disableLerp: true });
    }
  }, [scroll, loaded]);

  // Update active section on scroll
  useEffect(() => {
    if (!scroll) return;

    const onScroll = (obj: any) => {
      const scrollY = obj.scroll.y;

      // Adjust these values based on your section heights or use getBoundingClientRect in a more complex version
      if (scrollY < 600) setActiveSection("home");
      else if (scrollY < 1200) setActiveSection("about");
      else if (scrollY < 1800) setActiveSection("projects");
      else if (scrollY < 2400) setActiveSection("contact");
      else setActiveSection("footer");
    };

    scroll.on("scroll", onScroll);
    return () => scroll.off("scroll", onScroll);
  }, [scroll]);

  return (
    <div>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <Navbar scroll={scroll} activeSection={activeSection} />
      <Particles />
      <main ref={containerRef} data-scroll-container>
        <Hero scroll={scroll}/>
        <About />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
