import { useState } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import Education from "@/components/Education";

const stats = [
  { value: "8.662", label: "CGPA" },
  { value: "2+", label: "Projects" },
  { value: "6+", label: "Tech Skills" },
];

const About = () => {
  const { ref, isVisible, blurClass } = useScrollAnimation();
  const [imgHover, setImgHover] = useState(false);

  return (
    <section id="about" className="py-16 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6" ref={ref}>
        <div className={`transition-all duration-1000 ${blurClass}`}>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </div>

        <div className={`flex flex-col lg:flex-row gap-12 items-center transition-all duration-1000 delay-200 ${blurClass}`}>
          {/* Image with tilt effect */}
          <div
            className="flex-shrink-0 perspective-800"
            onMouseEnter={() => setImgHover(true)}
            onMouseLeave={() => setImgHover(false)}
          >
            <div className={`w-56 h-56 rounded-2xl border-2 border-primary/30 bg-card flex items-center justify-center overflow-hidden transition-all duration-500 ${imgHover ? "rotate-y-6 scale-105 shadow-2xl shadow-primary/20" : ""}`}>
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-card flex items-center justify-center">
                <span className={`font-display text-4xl font-bold text-primary/30 transition-all duration-500 ${imgHover ? "text-primary/60 scale-110" : ""}`}>AV</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="flex-1">
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base lg:text-lg mb-4">
              I'm a passionate B.Tech student in AI & Machine Learning at Guru Gobind Singh Indraprastha University, 
              with a strong foundation in building intelligent systems. I specialize in developing real-world AI/ML 
              solutions — from music genre classification using deep learning to sentiment analysis for financial markets.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base lg:text-lg mb-4">
              My expertise spans Python, TensorFlow, scikit-learn, and modern backend technologies like Flask and FastAPI. 
              I'm also pursuing a Minor Degree in AI/ML from IIT Ropar, deepening my understanding of advanced concepts.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
              I thrive at the intersection of machine learning and software engineering, building 
              end-to-end pipelines that transform raw data into actionable insights.
            </p>

            {/* Animated stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center p-4 rounded-xl border border-border bg-card/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-500 hover:-translate-y-1 ${isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-4 blur-sm"}`}
                  style={{ transitionDelay: isVisible ? `${600 + i * 150}ms` : "0ms" }}
                >
                  <div className="font-display text-xl sm:text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education nested under About */}
        <div className="mt-16">
          <Education />
        </div>
      </div>
    </section>
  );
};

export default About;
