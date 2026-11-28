import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

import { LanguageProvider } from "./context/LanguageProvider";

function App() {
  return (
    <LanguageProvider>
      <div className="site-layout">
        <Header />

        <main className="main-content">
          <Hero />
          <Projects />
          <About />
          <Contact />
        </main>
      </div>
    </LanguageProvider>
  );
}

export default App;
