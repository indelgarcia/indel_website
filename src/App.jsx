import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
// import Projects from "./components/Projects.jsx";
// import About from "./components/About.jsx";
// import Contact from "./components/Contact.jsx";

function App() {
  return (
    <div className="bg-neutral-950 text-neutral-100 min-h-screen font-sans">
      <Header />
      <main className="max-w-5xl mx-auto px-6 space-y-24 pt-24 pb-32">
        { <Hero /> /*
        <Projects />
        <About />
        <Contact /> */}
      </main>
      <footer className="text-center text-neutral-500 text-sm pb-12">
        © {new Date().getFullYear()} Your Name
      </footer>
    </div>
  );
}

export default App;
