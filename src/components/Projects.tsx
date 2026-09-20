import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

import projectGenreai from "@/assets/project-genreai.png";
import projectStocknews from "@/assets/project-stocknews.jpg";
import projectChronos from "@/assets/project-chronos.png";

const projects = [
  {
    id: "genreai",
    title: "GenreAI",
    description: "An AI-powered music genre classifier that analyzes audio features to predict genres in real-time using deep learning models.",
    image: projectGenreai,
    tag: "AI",
    link: "/projects/genreai",
  },
  {
    id: "stocknews",
    title: "StockNews",
    description: "A fintech dashboard aggregating real-time stock data with sentiment-analyzed news feeds to help investors make informed decisions.",
    image: projectStocknews,
    tag: "FinTech",
    link: "/projects/stocknews",
  },
  {
    id: "chronos",
    title: "Chronos",
    description: "A sleek productivity dashboard for tracking time, managing tasks, and visualizing workflow analytics across projects.",
    image: projectChronos,
    tag: "Dashboard",
    link: "/projects/chronos",
  },
];

const SLIDE_DURATION = 3500;

const Projects = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(0); // -1 left, 1 right, 0 initial
  const { ref: scrollRef, isVisible, blurClass } = useScrollAnimation();

  // Drag / swipe state
  const dragStartX = useRef(0);
  const isDragging = useRef(false);

  const total = projects.length;

  const goTo = useCallback(
    (index: number, dir?: number) => {
      setDirection(dir ?? (index > active ? 1 : -1));
      setActive(((index % total) + total) % total);
    },
    [active, total]
  );

  const next = useCallback(() => goTo(active + 1, 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1, -1), [active, goTo]);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(id);
  }, [isPaused, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  // Touch / swipe handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const diff = e.clientX - dragStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff < 0) next();
      else prev();
    }
  };

  /** Get offset index from active: -1, 0, +1, or "hidden" */
  const getSlidePosition = (index: number) => {
    const diff = ((index - active) % total + total) % total;
    if (diff === 0) return 0;
    if (diff === 1) return 1;
    if (diff === total - 1) return -1;
    return null; // hidden
  };

  return (
    <section id="projects" className="py-16 sm:py-24 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6" ref={scrollRef}>
        <div className={`transition-all duration-1000 ${blurClass}`}>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            Latest <span className="text-gradient">Work</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded mb-8 sm:mb-10" />
        </div>

        <div
          className={`transition-all duration-1000 delay-200 ${blurClass}`}
        >
          {/* Carousel container */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            style={{ touchAction: "pan-y" }}
          >
            {/* 3D Carousel viewport */}
            <div className="relative w-full overflow-hidden" style={{ perspective: "1200px" }}>
              <div className="relative w-full pb-4" style={{ minHeight: "clamp(320px, 55vw, 580px)" }}>
                {projects.map((project, index) => {
                  const pos = getSlidePosition(index);

                  // Hidden slides
                  if (pos === null) return null;

                  const isCenter = pos === 0;
                  const isLeft = pos === -1;
                  const isRight = pos === 1;

                  // Compute transform values
                  const translateX = isCenter ? 0 : isLeft ? -58 : 58;
                  const rotateY = isCenter ? 0 : isLeft ? 25 : -25;
                  const scale = isCenter ? 1 : 0.75;
                  const zIndex = isCenter ? 10 : 5;
                  const opacity = isCenter ? 1 : 0.55;

                  return (
                    <div
                      key={project.id}
                      className="absolute inset-0 flex items-center justify-center will-change-transform"
                      style={{
                        transform: `translateX(${translateX}%) rotateY(${rotateY}deg) scale(${scale})`,
                        zIndex,
                        opacity,
                        filter: isCenter ? "none" : "blur(3px) brightness(0.6)",
                        transition: "all 0.8s cubic-bezier(0.32, 0.72, 0, 1)",
                        pointerEvents: isCenter ? "auto" : "none",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <div className="w-full max-w-[90%] sm:max-w-[85%] md:max-w-3xl lg:max-w-4xl">
                        <Link
                          to={project.link}
                          className="group block rounded-xl sm:rounded-2xl overflow-hidden border border-border bg-card shadow-2xl shadow-background/80 transition-all duration-500 hover:border-primary/40 hover:shadow-primary/10"
                          tabIndex={isCenter ? 0 : -1}
                        >
                          <div className="relative w-full aspect-[16/9] overflow-hidden bg-secondary">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              draggable={false}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4 sm:p-6">
                              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed max-w-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                {project.description}
                              </p>
                            </div>
                          </div>
                          <div className="p-3 sm:p-5 flex items-center justify-between gap-3">
                            <h3 className="font-display text-sm sm:text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-500 truncate">
                              {project.title}
                            </h3>
                            <Badge
                              variant="outline"
                              className="shrink-0 text-[10px] sm:text-[11px] border-primary/30 text-muted-foreground group-hover:border-primary/60 group-hover:text-primary transition-all duration-500"
                            >
                              {project.tag}
                            </Badge>
                          </div>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prev}
              aria-label="Previous project"
              className="absolute left-1 sm:left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-card/80 border border-border backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-card transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next project"
              className="absolute right-1 sm:right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-card/80 border border-border backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-card transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Slider indicators */}
          <div className="flex items-center justify-center gap-3 mt-6 sm:mt-8">
            {projects.map((project, i) => {
              const isActive = i === active;
              return (
                <button
                  key={project.id}
                  onClick={() => goTo(i)}
                  aria-label={`Go to ${project.title}`}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-500 ${
                    isActive ? "w-12 bg-primary/20" : "w-6 bg-muted hover:bg-muted-foreground/40"
                  }`}
                >
                  {isActive && !isPaused && (
                    <span
                      key={`${i}-${isPaused}`}
                      className="absolute inset-y-0 left-0 bg-primary rounded-full animate-indicator-fill"
                      style={{ animationDuration: `${SLIDE_DURATION}ms` }}
                    />
                  )}
                  {isActive && isPaused && (
                    <span className="absolute inset-0 bg-primary rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
