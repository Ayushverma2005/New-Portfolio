import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  tag: string;
  link: string;
  index: number;
  total: number;
}

const ProjectCard = ({ title, description, image, tag, link, index, total }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasBeenVisible = useRef(false);

  useEffect(() => {
    if (hasBeenVisible.current) return;
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          hasBeenVisible.current = true;
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="sticky top-24 transition-all duration-700 ease-out"
      style={{
        zIndex: index + 1,
        opacity: isVisible ? 1 : 0,
        transform: `scale(${1 - (total - 1 - index) * 0.03}) translateY(${isVisible ? "0px" : "40px"})`,
      }}
    >
      <Link
        to={link}
        className="group block rounded-xl overflow-hidden border border-border bg-card shadow-2xl shadow-background/80 transition-all duration-500 ease-out hover:border-primary/40 hover:shadow-primary/10 max-w-4xl mx-auto"
      >
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-secondary">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out flex items-end p-6">
            <p className="text-sm text-foreground/90 leading-relaxed max-w-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
              {description}
            </p>
          </div>
        </div>

        <div className="p-5 flex items-center justify-between gap-3">
          <h3 className="font-display text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-500 truncate">
            {title}
          </h3>
          <Badge
            variant="outline"
            className="shrink-0 text-[11px] border-primary/30 text-muted-foreground group-hover:border-primary/60 group-hover:text-primary transition-all duration-500"
          >
            {tag}
          </Badge>
        </div>
      </Link>
    </div>
  );
};

export default ProjectCard;
