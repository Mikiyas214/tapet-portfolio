import Header from "./components/Header";
import Hero from "./components/Hero";
import NFCShowcase from "./components/NFCShowcase";
import About from "./components/About";
import PortfolioProjects from "./components/PortfolioProjects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white min-h-screen transition-colors duration-300">
      <Header />
      <main className="pt-24 flex flex-col items-center gap-10">
        <Hero />
        <NFCShowcase />
        <About />
        <PortfolioProjects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;