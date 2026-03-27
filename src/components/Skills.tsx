import { useState } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const skillCategories = [
  {
    title: "Languages",
    icon: "💻",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 75 },
      { name: "C++", level: 65 },
      { name: "SQL", level: 70 },
    ],
  },
  {
    title: "AI / ML",
    icon: "🧠",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "PyTorch", level: 75 },
      { name: "scikit-learn", level: 80 },
      { name: "Keras", level: 80 },
      { name: "OpenCV", level: 70 },
      { name: "NLTK", level: 75 },
      { name: "Librosa", level: 70 },
      { name: "Pandas", level: 85 },
      { name: "NumPy", level: 85 },
    ],
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React", level: 80 },
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Flask", level: 80 },
      { name: "FastAPI", level: 75 },
      { name: "Node.js", level: 70 },
      { name: "REST APIs", level: 85 },
    ],
  },
  {
    title: "Database",
    icon: "🗄️",
    skills: [
      { name: "PostgreSQL", level: 75 },
      { name: "MongoDB", level: 70 },
      { name: "MySQL", level: 75 },
      { name: "Firebase", level: 65 },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "🔧",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
      { name: "Docker", level: 65 },
      { name: "Linux", level: 70 },
      { name: "VS Code", level: 90 },
      { name: "Jupyter", level: 85 },
    ],
  },
];

const Skills = () => {
  const { ref, isVisible, blurClass } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <div className={`transition-all duration-1000 ${blurClass}`}>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </div>

        {/* Category tabs */}
        <div className={`flex flex-wrap gap-2 mb-8 transition-all duration-1000 delay-100 ${blurClass}`}>
          {skillCategories.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeCategory === i
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground hover:bg-primary/5"
              }`}
            >
              <span className={`transition-transform duration-300 ${activeCategory === i ? "scale-125" : ""}`}>{cat.icon}</span>
              {cat.title}
            </button>
          ))}
        </div>

        {/* Active category skills */}
        <div className={`transition-all duration-1000 delay-200 ${blurClass}`}>
          <div key={activeCategory} className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-8 skill-tab-content">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl">{skillCategories[activeCategory].icon}</span>
              <h3 className="font-display text-2xl font-bold text-primary">{skillCategories[activeCategory].title}</h3>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {skillCategories[activeCategory].skills.map((skill, si) => (
                <div
                  key={skill.name}
                  className="group relative"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-sm font-medium transition-all duration-300 ${hoveredSkill === skill.name ? "text-primary translate-x-1" : "text-foreground/80"}`}>
                      {skill.name}
                    </span>
                    <span className={`text-xs font-mono tabular-nums transition-all duration-500 ${hoveredSkill === skill.name ? "text-primary scale-110" : "text-muted-foreground"}`}>
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress bar track */}
                  <div className="h-3 w-full rounded-full bg-secondary/80 overflow-hidden relative">
                    {/* Animated stripe overlay */}
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${hoveredSkill === skill.name ? "opacity-100" : "opacity-0"}`}
                      style={{
                        backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 6px, hsl(var(--primary) / 0.08) 6px, hsl(var(--primary) / 0.08) 12px)",
                      }}
                    />

                    {/* Fill bar */}
                    <div
                      className="h-full rounded-full relative overflow-hidden transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${skill.level}%` : "0%",
                        transitionDelay: `${si * 100 + 300}ms`,
                        background: `linear-gradient(90deg, hsl(var(--primary)), hsl(0 72% 60%), hsl(var(--primary)))`,
                        backgroundSize: "200% 100%",
                        animation: isVisible ? "shimmer 3s linear infinite" : "none",
                        animationDelay: `${si * 200}ms`,
                      }}
                    >
                      {/* Inner shine */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />

                      {/* Glow pulse at end */}
                      <div
                        className={`absolute right-0 top-0 bottom-0 w-4 rounded-full transition-opacity duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}
                        style={{
                          background: "radial-gradient(circle at right, hsl(var(--primary) / 0.8), transparent)",
                          transitionDelay: `${si * 100 + 800}ms`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mini overview grid */}
        <div className={`grid grid-cols-3 sm:grid-cols-6 gap-3 mt-8 transition-all duration-1000 delay-300 ${blurClass}`}>
          {skillCategories.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(i)}
              className={`p-3 rounded-xl border text-center transition-all duration-300 hover:-translate-y-1 ${
                activeCategory === i
                  ? "border-primary/50 bg-primary/10 shadow-md shadow-primary/10"
                  : "border-border bg-card/50 hover:border-primary/30"
              }`}
            >
              <span className="text-xl block mb-1">{cat.icon}</span>
              <span className="text-[10px] text-muted-foreground font-medium">{cat.skills.length} skills</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
