import { useState, useEffect, useMemo, useCallback } from "react";
import { Mail, Linkedin, Github, Globe, MapPin, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

const roles = ["AI/ML Engineer"];

const FloatingParticle = ({ delay, x, size }: { delay: number; x: number; size: number }) => (
  <div
    className="absolute rounded-full bg-primary/20 animate-float-particle"
    style={{
      left: `${x}%`,
      width: size,
      height: size,
      animationDelay: `${delay}s`,
      animationDuration: `${6 + Math.random() * 4}s`,
    }}
  />
);

const Hero = () => {
  const [showName, setShowName] = useState(false);
  const [showRole, setShowRole] = useState(false);
  const [showTagline, setShowTagline] = useState(false);
  const [showLinks, setShowLinks] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        delay: i * 0.5,
        x: Math.random() * 100,
        size: 2 + Math.random() * 4,
      })),
    []
  );

  useEffect(() => {
    const timers = [
      setTimeout(() => setShowName(true), 200),
      setTimeout(() => setShowRole(true), 600),
      setTimeout(() => setShowTagline(true), 1000),
      setTimeout(() => setShowLinks(true), 1400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const tick = useCallback(() => {
    if (isPaused) return;
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      const next = currentRole.slice(0, displayText.length + 1);
      setDisplayText(next);
      if (next.length === currentRole.length) {
        setIsPaused(true);
        setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      const next = currentRole.slice(0, displayText.length - 1);
      setDisplayText(next);
      if (next.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }
  }, [displayText, isDeleting, roleIndex, isPaused]);

  useEffect(() => {
    if (isPaused) return;
    const speed = isDeleting ? 40 : 80;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isPaused, isDeleting]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Strong dark base */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Cinematic red wash */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-red-900/45" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.65)_70%,rgba(0,0,0,0.9)_100%)]" />

      {/* Subtle blur for depth */}
      <div className="absolute inset-0 backdrop-blur-[1.2px]" />

      {/* Tech grid */}
      <div
        className="absolute inset-0 opacity-[0.012] animate-grid-drift"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 72% 51%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 72% 51%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Softer red glow */}
      <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/8 rounded-full blur-[160px] animate-pulse-slow" />

      <div className="container mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-8 sm:gap-12 relative z-10">
        {/* LEFT */}
        <div className="flex-1 text-center lg:text-left">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-sm text-muted-foreground mb-6 transition-all duration-700 ${showName ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
          >
            <MapPin className="w-3.5 h-3.5 text-primary" />
            Delhi, India
          </div>

          <h1
            className={`font-display text-3xl sm:text-5xl md:text-7xl font-bold mb-4 transition-all duration-700 ${showName ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
          >
            Ayush <span className="text-gradient animate-shimmer bg-[length:200%_100%]">Verma</span>
          </h1>

          <div
            className={`font-display text-base sm:text-xl md:text-2xl mb-6 h-8 transition-all duration-700 ${showRole ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
          >
            <span className="text-primary">{displayText}</span>
            <span className="inline-block w-0.5 h-6 bg-primary ml-0.5 animate-blink align-middle" />
          </div>

          <p
            className={`text-sm sm:text-base text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed transition-all duration-700 ${showTagline ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
          >
            Passionate about building intelligent systems that bridge the gap between cutting-edge AI research and real-world applications.
          </p>

          <div
            className={`flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-start transition-all duration-700 ${showLinks ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
          >
            {[
              { href: "mailto:ayushverma.230805@gmail.com", icon: Mail, label: "Email", primary: true },
              { href: "https://www.linkedin.com/in/ayush-verma-988256299/", icon: Linkedin, label: "LinkedIn" },
              { href: "https://github.com/Ayushverma2005", icon: Github, label: "GitHub" },
              { href: "https://ayush-verma-portfolio.lovable.app/", icon: Globe, label: "Portfolio" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.primary ? undefined : "_blank"}
                rel={link.primary ? undefined : "noopener noreferrer"}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${link.primary
                  ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-primary/25"
                  : "border border-border hover:border-primary/50 hover:bg-primary/5 hover:shadow-primary/10"
                  }`}
              >
                <link.icon className="w-4 h-4" /> {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT AV */}
        <div
          className={`flex-shrink-0 transition-all duration-1000 ${showName ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
        >
          <div className="relative group">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary via-red-400 to-primary opacity-25 blur-md animate-spin-slow" />
            <div className="w-40 h-40 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full border-4 border-primary/50 bg-card/30 backdrop-blur flex items-center justify-center">
              <span className="font-display text-4xl sm:text-6xl md:text-7xl font-bold text-primary/50">AV</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-background z-10" />

      {/* Scroll */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce group z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground/50 group-hover:text-primary transition-colors">Scroll</span>
          <ChevronDown className="w-5 h-5 text-muted-foreground/50 group-hover:text-primary transition-colors" />
        </div>
      </a>
    </section>
  );
};

export default Hero;
