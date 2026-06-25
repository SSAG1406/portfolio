import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Research from "@/components/Research";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Leadership from "@/components/Leadership";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

// Re-checks live content (e.g. /admin edits to Projects) at most once a
// minute, instead of baking it in permanently at build time.
export const revalidate = 60;

export default function Home() {
  return (
    <main className="bg-ink min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Research />
      <Projects />
      <Journey />
      <Skills />
      <Leadership />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  );
}
