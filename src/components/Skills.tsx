import { useState, useRef, useCallback } from "react";
// useState used by SkillChip
import useScrollAnimation from "@/hooks/useScrollAnimation";

const skillCategories = [
  {
    title: "Languages",
    icon: "💻",
    skills: [
      { name: "Java", level: 90 },
      { name: "Python", level: 90 },
      /*{ name: "JavaScript", level: 80 },*/
      { name: "C", level: 65 },
      { name: "SQL", level: 70 },
      /*{ name: "HTML/CSS", level: 90 },*/
    ],
  },
  {
    title: "AI / ML",
    icon: "🧠",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "PyTorch", level: 75 },
      { name: "Scikit-Learn", level: 80 },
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
      { name: "Next.js", level: 90 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      /*{ name: "Flask", level: 80 },*/
      { name: "FastAPI", level: 75 },
      /*{ name: "Node.js", level: 70 },*/
    ],
  },
  {
    title: "Database",
    icon: "🗄️",
    skills: [
      /*{ name: "PostgreSQL", level: 75 },*/
      { name: "MySQL", level: 75 }
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "🔧",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
      { name: "Docker", level: 65 },
      { name: "Vercel", level: 70 },
      { name: "Streamlit", level: 90 },
      { name: "Cursor", level: 85 },
    ],
  },
];

/* ——— Magnetic‑glow skill chip ——— */
const SkillChip = ({
  name,
  index,
  isVisible,
}: {
  name: string;
  index: number;
  isVisible: boolean;
}) => {
  const chipRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!chipRef.current) return;
      const rect = chipRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setGlowPos({ x, y });
    },
    []
  );

  return (
    <div
      ref={chipRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group cursor-default"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.92)",
        transition: `all 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${index * 60}ms`,
      }}
    >
      {/* Glow layer */}
      <div
        className="absolute -inset-[1px] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[2px]"
        style={{
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, hsl(var(--primary) / 0.55), transparent 70%)`,
        }}
      />

      {/* Chip body */}
      <div
        className="relative px-4 py-2.5 rounded-xl border border-border/60 bg-card/90 backdrop-blur-sm
                    flex items-center gap-2.5 transition-all duration-300
                    group-hover:border-primary/50 group-hover:bg-primary/[0.06] group-hover:shadow-lg group-hover:shadow-primary/10"
      >
        {/* Dot indicator */}
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-500"
          style={{
            background: isHovered
              ? "hsl(var(--primary))"
              : "hsl(var(--muted-foreground) / 0.4)",
            boxShadow: isHovered
              ? "0 0 8px hsl(var(--primary) / 0.6)"
              : "none",
            transform: isHovered ? "scale(1.4)" : "scale(1)",
          }}
        />

        <span
          className="text-sm font-medium transition-colors duration-300 whitespace-nowrap"
          style={{
            color: isHovered
              ? "hsl(var(--primary))"
              : "hsl(var(--foreground) / 0.8)",
          }}
        >
          {name}
        </span>
      </div>
    </div>
  );
};

/* ——— Main Skills component ——— */
const Skills = () => {
  const { ref, isVisible, blurClass } = useScrollAnimation();
  return (
    <section id="skills" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Ambient bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        {/* Heading */}
        <div className={`transition-all duration-1000 ${blurClass}`}>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </div>

        {/* Skill cards grid */}
        <div
          className={`grid gap-6 md:grid-cols-2 lg:grid-cols-3 transition-all duration-1000 delay-200 ${blurClass}`}
        >
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm p-6
                         transition-all duration-500 hover:border-primary/30 hover:bg-card/80
                         skill-tab-content group/card"
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-xl
                                group-hover/card:bg-primary/15 group-hover/card:border-primary/30 transition-all duration-300">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground/90">
                    {cat.title}
                  </h3>
                  <span className="text-[11px] text-muted-foreground">
                    {cat.skills.length} {cat.skills.length === 1 ? "skill" : "skills"}
                  </span>
                </div>
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, si) => (
                  <SkillChip
                    key={skill.name}
                    name={skill.name}
                    index={si}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Total skills counter */}
        <div
          className={`mt-10 flex items-center justify-center gap-3 text-muted-foreground text-sm transition-all duration-1000 delay-400 ${blurClass}`}
        >
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-border" />
          <span className="font-mono tabular-nums">
            {skillCategories.reduce((sum, c) => sum + c.skills.length, 0)}
          </span>
          <span>technologies & counting</span>
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-border" />
        </div>
      </div>
    </section>
  );
};

export default Skills;
