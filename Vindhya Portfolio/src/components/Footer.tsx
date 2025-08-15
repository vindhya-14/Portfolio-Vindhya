const Footer = () => {
  return (
    <footer className="relative py-10">
      <div className="mx-auto flex w-[min(1080px,92vw)] flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Vindhya. All rights reserved.</p>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <a href="#home" className="hover:text-foreground">Home</a>
          <a href="#projects" className="hover:text-foreground">Projects</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
