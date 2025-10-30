function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 backdrop-blur bg-neutral-900/50 border-b border-neutral-800">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between text-sm">
        <a href="#top" className="font-medium text-neutral-100">
          Indel Garcia
        </a>
        <div className="flex gap-6 text-neutral-400">
          <a href="#projects" className="hover:text-neutral-100">Projects</a>
          <a href="#about" className="hover:text-neutral-100">About</a>
          <a href="#contact" className="hover:text-neutral-100">Contact</a>
          <a
            href="/resume.pdf"
            className="text-neutral-100 border border-neutral-700 rounded px-2 py-1 hover:bg-neutral-800 hover:border-neutral-600"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
