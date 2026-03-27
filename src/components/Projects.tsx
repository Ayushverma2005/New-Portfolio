import { useRef } from "react";
import ProjectCard from "@/components/ProjectCard";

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

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="projects" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
          Latest <span className="text-gradient">Work</span>
        </h2>
        <div className="w-16 h-1 bg-primary rounded mb-10" />

        <div ref={sectionRef} className="relative" style={{ height: `${(projects.length - 1) * 120 + 80}vh` }}>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              {...project}
              index={i}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
