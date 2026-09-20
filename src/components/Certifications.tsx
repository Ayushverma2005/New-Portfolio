import { Award } from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const certifications = [
  {
    title: "Build Your Own Chatbot",
    org: "IBM",
    period: "2024",
    detail: "Certified in building conversational AI agents",
  },
  {
    title: "Python and Artificial Intelligence",
    org: "GDSC",
    period: "2024",
    detail: "Certified in Python programming and AI fundamentals",
  },
];

const Certifications = () => {
  const { ref, isVisible, blurClass } = useScrollAnimation();

  return (
    <section id="certifications" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6" ref={ref}>
        <div className={`transition-all duration-1000 ${blurClass}`}>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </div>

        <div className="space-y-6">
          {certifications.map((cert, i) => (
            <div
              key={cert.title}
              className={`group flex gap-3 sm:gap-6 items-start transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0 blur-0" : "opacity-0 -translate-x-8 blur-sm"}`}
              style={{ transitionDelay: isVisible ? `${(i + 1) * 250}ms` : "0ms" }}
            >
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-primary bg-background flex items-center justify-center z-10 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                <Award className="w-5 h-5 text-primary group-hover:animate-bounce-subtle" />
              </div>

              <div className="flex-1 rounded-xl border border-border bg-card p-3 sm:p-5 group-hover:border-primary/30 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-primary/5 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <h3 className="font-display font-semibold text-sm sm:text-lg group-hover:text-primary transition-colors duration-300">{cert.title}</h3>
                  <span className="text-xs text-primary font-medium px-2 py-0.5 rounded-full bg-primary/10">{cert.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{cert.org}</p>
                <p className="text-sm text-muted-foreground/80">{cert.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
