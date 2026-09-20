import { Mail, Linkedin, Github, Globe, ArrowUpRight, Send } from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import techBg from "@/assets/tech-network.jpg";

const socialLinks = [
  { icon: Mail, label: "ayushverma.230805@gmail.com", href: "mailto:ayushverma.230805@gmail.com", color: "from-red-500/20 to-orange-500/20" },
  { icon: Linkedin, label: "LinkedIn Profile", href: "https://www.linkedin.com/in/ayush-verma-988256299/", color: "from-blue-500/20 to-cyan-500/20" },
  { icon: Github, label: "GitHub Profile", href: "https://github.com/Ayushverma2005", color: "from-gray-500/20 to-slate-500/20" },
  { icon: Globe, label: "Portfolio Website", href: "https://ayush-verma-portfolio.lovable.app/", color: "from-primary/20 to-red-400/20" },
];

const Contact = () => {
  const { ref, isVisible, blurClass } = useScrollAnimation();

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden">
      {/* ===== Right-side tech background image ===== */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Keep your existing glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />

        {/* Tech network image on the right */}
        <div className="absolute right-0 top-0 h-full w-full sm:w-[60%]">
          <img
            src={techBg}
            alt="Tech background"
            className="h-full w-full object-cover opacity-60 saturate-90"
          />
          <div className="absolute inset-0 bg-background/10" />
          {/* Fade mask so it blends into your dark theme */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/60 to-background bg-background/10" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className={`transition-all duration-1000 ${blurClass}`}>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded mb-4" />
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-lg mb-8 sm:mb-12">
            I'm always open to discussing new projects, opportunities in AI/ML, or just having a chat about technology.
          </p>
        </div>

        {/* ===== CTA card with subtle glow frame ===== */}
        <div
          className={`relative rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-5 sm:p-8 md:p-10 max-w-3xl transition-all duration-1000 delay-200 ${blurClass} shadow-[0_20px_80px_-20px_rgba(0,0,0,0.6)]`}
        >
          {/* Glow outline */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl border border-primary/30 shadow-[0_0_40px_rgba(239,68,68,0.15)]" />
          {/* Bottom glow bar */}
          <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[60%] h-1 bg-primary/60 blur-lg rounded-full" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
                <Send className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">Let's Connect</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {socialLinks.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className={`group relative flex items-center gap-3 sm:gap-4 p-3 sm:p-5 rounded-xl border border-border bg-gradient-to-br ${link.color}
                    hover:border-primary/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10
                    ${isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-sm"}`}
                  style={{ transitionDelay: isVisible ? `${400 + i * 120}ms` : "0ms" }}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-background/80 border border-border flex items-center justify-center group-hover:border-primary/40 group-hover:scale-110 transition-all duration-300">
                    <link.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-foreground block truncate group-hover:text-primary transition-colors duration-300">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
