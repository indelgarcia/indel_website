function Hero() {
  return (
    <section id="top" className="pt-12">
      <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
        Hi, I am Indel
      </p>

      <h1 className="text-4xl sm:text-5xl font-semibold text-neutral-100 leading-tight mt-4">
        I like tech and build things sometimes.
      </h1>

      <p className="text-neutral-400 text-lg leading-relaxed max-w-xl mt-6">
        Current Boston College Senior who is a quick learner. I enjoy working with AI, Data, and Networks
      </p>

      <div className="flex flex-wrap gap-4 mt-8 text-sm">
        <a
          href="#projects"
          className="bg-neutral-100 text-neutral-900 font-medium px-4 py-2 rounded hover:bg-neutral-300"
        >
          View my work
        </a>
        <p></p>
        <a
          href="#contact"
          className="border border-neutral-700 text-neutral-100 font-medium px-4 py-2 rounded hover:bg-neutral-800 hover:border-neutral-600"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}

export default Hero;
