import { useState } from "react";
import { List, X } from "phosphor-react";
import { Button } from "@/components/ui/button";
import LocomotiveScroll from "locomotive-scroll";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  scroll: LocomotiveScroll | null;
  activeSection: string;
}

const Navbar = ({ scroll, activeSection }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  const handleScrollTo = (href: string) => {
    const id = href.replace("#", "");
    if (scroll) {
      const el = scroll.el.querySelector(`#${id}`);
      console.log("Scrolling to:", id, "Element found:", el);
      if (el) {
        scroll.scrollTo(el, {
          offset: -100,
          duration: 700,
          easing: [0.25, 0, 0.35, 1],
        });
      } else {
        console.warn(`Element with id '${id}' not found inside LocomotiveScroll container.`);
      }
    } else {
      console.warn("LocomotiveScroll instance not ready");
    }
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-md border-b border-muted/20">
      <nav className="mx-auto flex w-full max-w-full items-center justify-between p-3 px-6 md:px-12 rounded-2xl glass-card">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleScrollTo("#home");
          }}
          className="font-extrabold tracking-tight neon-gradient-text text-xl cursor-pointer"
        >
          V
        </a>

        <div className="hidden gap-6 md:flex">
          {navItems.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo(n.href);
              }}
              className={`text-sm cursor-pointer ${
                activeSection === n.href.replace("#", "")
                  ? "text-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button asChild variant="neon" size="sm">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#contact");
              }}
            >
              Let’s talk
            </a>
          </Button>
        </div>

        <button
          className="md:hidden btn-neon h-10 w-10 rounded-md flex items-center justify-center"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>

        {open && (
          <div className="absolute top-full left-0 right-0 mt-2 rounded-b-2xl bg-background/80 p-4 backdrop-blur-md md:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(n.href);
                  }}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
                >
                  {n.label}
                </a>
              ))}
              <Button asChild variant="hero" size="sm" className="mt-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo("#contact");
                  }}
                >
                  Let’s talk
                </a>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
