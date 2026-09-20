import { GraduationCap } from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const timeline = [
  {
    icon: GraduationCap,
    title: "B.Tech in AI & Machine Learning",
    org: "Guru Gobind Singh Indraprastha University (GGSIPU)",
    period: "2023 – 2027",
    detail: "CGPA: 8.662",
  },
  {
    icon: GraduationCap,
    title: "Minor Degree in AI/ML",
    org: "Indian Institute of Technology, Ropar (IIT Ropar)",
    period: "2025 – 2026",
    detail: "Advanced coursework in machine learning and artificial intelligence",
  },
];

const Education = () => {
  const { ref, isVisible, blurClass } = useScrollAnimation();

  return (
    <div ref={ref}>
      <div className={`transition-all duration-1000 ${blurClass}`}>
        <h3 className="font-display text-xl sm:text-2xl font-bold mb-6">
          Education <span className="text-gradient">Background</span>
        </h3>
      </div>

      <div className="relative">

        <div className="space-y-6">
          {timeline.map((item, i) => (
            <div
              key={item.title}
              className={`group flex gap-3 sm:gap-6 items-start transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0 blur-0" : "opacity-0 -translate-x-8 blur-sm"}`}
              style={{ transitionDelay: isVisible ? `${(i + 1) * 250}ms` : "0ms" }}
            >
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-primary bg-background flex items-center justify-center z-10 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                <item.icon className="w-5 h-5 text-primary group-hover:animate-bounce-subtle" />
              </div>

              <div className="flex-1 rounded-xl border border-border bg-card p-3 sm:p-5 group-hover:border-primary/30 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-primary/5 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <h4 className="font-display font-semibold text-sm sm:text-lg group-hover:text-primary transition-colors duration-300">{item.title}</h4>
                  <span className="text-xs text-primary font-medium px-2 py-0.5 rounded-full bg-primary/10">{item.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{item.org}</p>
                <p className="text-sm text-muted-foreground/80">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
