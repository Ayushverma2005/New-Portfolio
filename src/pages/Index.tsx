import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import BackToTop from "@/components/BackToTop";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />

      {/* Footer */}
      <footer className="py-6 sm:py-8 border-t border-border text-center px-4">
        <p className="text-xs sm:text-sm text-muted-foreground">
          © 2025 Ayush Verma. Built with passion & <span className="text-primary">❤</span>
        </p>
      </footer>
      <BackToTop />
    </div>
  );
};

export default Index;
