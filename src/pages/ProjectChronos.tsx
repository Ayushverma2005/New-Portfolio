import { Link } from "react-router-dom";
import { ArrowLeft, Brain, Server, Monitor, Target, Rocket, Thermometer, Layers, TestTube } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import projectChronos from "@/assets/project-chronos.png";

const marqueeText1 = "Machine Learning • Telemetry • Real-Time Optimization • Performance Monitoring • Decision Engine • FastAPI • System Intelligence •";
const marqueeText2 = "Telemetry Processing • Real-Time Systems • Resource Optimization • Latency Monitoring • Power Management • Backend API • ML Engine •";

const MarqueeRibbon = ({ text, direction = "left", className = "" }: { text: string; direction?: "left" | "right"; className?: string }) => (
  <div className={`overflow-hidden py-2.5 backdrop-blur-md border border-primary/10 bg-primary/[0.03] ${className}`}>
    <div
      className="flex whitespace-nowrap gap-8"
      style={{
        animation: `marquee-${direction} 30s linear infinite`,
        width: "max-content",
      }}
    >
      {Array.from({ length: 4 }).map((_, i) => (
        <span key={i} className="text-xs font-display font-medium tracking-[0.2em] uppercase text-muted-foreground/60">
          {text}
        </span>
      ))}
    </div>
  </div>
);

const ProjectChronos = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Back Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 font-display text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>
      </nav>

      {/* Cinematic Hero */}
      <header className="relative pt-28 pb-0 overflow-hidden">
        {/* Radial gradient background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(0_72%_51%/0.06)_0%,_transparent_70%)]" />
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_hsl(0_0%_5%)_100%)]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-primary/40 text-primary">AI / Systems / Dashboard</Badge>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight">
              Chronos<br />
              <span className="text-gradient">Classification System</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-14">
              Intelligent System Load Prediction & Thermal-Aware Decision Engine — real-time overload prediction using deep learning LSTM models.
            </p>
          </div>

          {/* Hero Image with bottom fade */}
          <div className="max-w-5xl mx-auto relative">
            <div className="rounded-2xl overflow-hidden border border-border/50 shadow-[0_20px_80px_-20px_hsl(0_72%_51%/0.2)]">
              <img src={projectChronos} alt="Chronos Dashboard" className="w-full aspect-[16/9] object-cover" />
            </div>
            {/* Bottom fade blend */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Marquee Ribbons */}
        <div className="relative mt-[-1rem] z-20 space-y-3 py-6">
          <MarqueeRibbon
            text={marqueeText1}
            direction="left"
            className="rotate-[1.5deg] -mx-4 shadow-[0_0_20px_hsl(0_72%_51%/0.08)]"
          />
          <MarqueeRibbon
            text={marqueeText2}
            direction="right"
            className="-rotate-[1.5deg] -mx-4 shadow-[0_0_20px_hsl(0_72%_51%/0.08)]"
          />
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-6 pb-24">
        <div className="max-w-4xl mx-auto space-y-16">

          {/* Overview */}
          <Section icon={<Target className="w-5 h-5 text-primary" />} title="Overview">
            <p>Chronos is an end-to-end AI-powered system designed to predict system overload risk in real time and make smart, thermal-aware performance decisions. It combines a deep learning LSTM model for time-series overload prediction, a decision engine that adapts system behavior based on risk and thermal state, a thermal simulator, a scalable backend, and a modern frontend dashboard.</p>
            <p>Chronos simulates real-world telemetry such as CPU usage, GPU usage, power consumption, and temperature, learns their temporal patterns, and predicts the probability of future overload before it happens.</p>
          </Section>

          {/* ML Model */}
          <Section icon={<Brain className="w-5 h-5 text-primary" />} title="Machine Learning: Overload Prediction">
            <h4 className="font-display font-semibold text-foreground mb-3">Problem Formulation</h4>
            <p>Chronos frames overload detection as a <strong>time-series regression problem</strong>: Given the last N timesteps of system telemetry (CPU, GPU, power, temperature), predict the probability of system overload in the near future.</p>

            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Model Architecture</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <StatCard label="Model Type" value="LSTM" />
              <StatCard label="Output" value="Overload Probability [0,1]" />
              <StatCard label="Loss Function" value="MSE" />
              <StatCard label="Optimizer" value="Adam" />
            </div>

            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Input Features (per timestep)</h4>
            <ul className="space-y-2">
              <li>CPU usage (%)</li>
              <li>GPU usage (%)</li>
              <li>Power consumption (W)</li>
              <li>Temperature (°C)</li>
            </ul>

            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Why LSTM?</h4>
            <p>System telemetry is sequential and temporal dependencies matter (e.g., rising temperature + sustained GPU load ≠ same as short spikes). LSTM excels at capturing these long-range temporal patterns.</p>

            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Training & Evaluation</h4>
            <ul className="space-y-2">
              <li>Rapid convergence with close training/validation loss alignment</li>
              <li>Predictions vs Actual scatter plot shows near-diagonal alignment</li>
              <li>Validates that the model learns underlying temporal dynamics of system load</li>
            </ul>
          </Section>

          {/* Simulation & Testing */}
          <Section icon={<TestTube className="w-5 h-5 text-primary" />} title="Simulation & Testing">
            <h4 className="font-display font-semibold text-foreground mb-3">Thermal Simulator</h4>
            <p>Models how temperature evolves based on CPU/GPU load, power usage, and cooling behavior. Allows testing what-if scenarios without real hardware.</p>

            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Decision Engine Tests</h4>
            <ul className="space-y-2">
              <li>Validates when overload probability crosses thresholds</li>
              <li>Tests system mode switching (performance vs power-save)</li>
              <li>Ensures thermal limits are respected</li>
            </ul>

            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Verification Scripts</h4>
            <p>Ensure correct ordering of operations, stable decision flow, and consistent behavior under stress conditions.</p>
          </Section>

          {/* Backend */}
          <Section icon={<Server className="w-5 h-5 text-primary" />} title="Backend Architecture">
            <p>Chronos uses a <strong>containerized microservice-style setup</strong> managed via Docker Compose.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="font-display font-semibold text-foreground mb-2">API Service</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-4">
                  <li>Endpoints for submitting telemetry</li>
                  <li>Fetching predictions</li>
                  <li>Getting system status</li>
                  <li>Loads trained ML model for inference</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="font-display font-semibold text-foreground mb-2">Worker Service</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-4">
                  <li>Background processing</li>
                  <li>Simulation tasks</li>
                  <li>Decision logic execution</li>
                </ul>
              </div>
            </div>
          </Section>

          {/* Frontend */}
          <Section icon={<Monitor className="w-5 h-5 text-primary" />} title="Frontend Dashboard">
            <p>A modern web dashboard built with <strong>React/TypeScript</strong> for live monitoring and visualization.</p>
            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Dashboard Features</h4>
            <ul className="space-y-2">
              <li>Live charts for CPU, GPU, Power, Temperature, and Overload Probability</li>
              <li>Visual thresholds & alerts</li>
              <li>Real-time visualization of system health</li>
              <li>Makes AI decisions transparent — shows why the system is switching modes</li>
              <li>Operator-style control panel for intelligent infrastructure</li>
            </ul>
          </Section>

          {/* E2E Flow */}
          <Section icon={<Layers className="w-5 h-5 text-primary" />} title="End-to-End Flow">
            <div className="p-4 rounded-lg bg-secondary/50 border border-border font-mono text-sm text-muted-foreground">
              <p>Telemetry generated/received (CPU, GPU, Power, Temp)</p>
              <p className="text-primary">↓</p>
              <p>Backend preprocesses the data</p>
              <p className="text-primary">↓</p>
              <p>LSTM model predicts overload probability</p>
              <p className="text-primary">↓</p>
              <p>Decision engine checks risk + thermal constraints</p>
              <p className="text-primary">↓</p>
              <p>Frontend dashboard visualizes metrics & decisions</p>
            </div>
          </Section>

          {/* Why interesting */}
          <Section icon={<Rocket className="w-5 h-5 text-primary" />} title="Why Chronos Is Interesting">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {[
                "Combines ML + Systems + Simulation + UI",
                "Not just prediction — includes decision-making",
                "Time-series modeling in real engineering context",
                "Production-style architecture, not just a notebook",
                "Perfect for AI/ML portfolios & MLOps showcases",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-secondary/30 border border-border">
                  <span className="text-primary mt-0.5">✓</span>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Future */}
          <Section icon={<Thermometer className="w-5 h-5 text-primary" />} title="Future Improvements">
            <ul className="space-y-2">
              <li>Real hardware telemetry ingestion</li>
              <li>More complex models (Transformer / Temporal CNN)</li>
              <li>Multi-step forecasting</li>
              <li>Anomaly detection mode</li>
              <li>Auto-scaling / policy learning via reinforcement learning</li>
            </ul>
          </Section>

          {/* Tech Stack */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {["Python", "LSTM (Keras/PyTorch)", "NumPy", "Docker", "Docker Compose", "React", "TypeScript", "Matplotlib"].map((tech) => (
                <Badge key={tech} variant="outline" className="border-primary/30 text-muted-foreground">{tech}</Badge>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const Section = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
  <section>
    <div className="flex items-center gap-3 mb-4">
      {icon}
      <h3 className="font-display text-2xl font-bold text-foreground">{title}</h3>
    </div>
    <div className="text-muted-foreground leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-foreground">
      {children}
    </div>
  </section>
);

const StatCard = ({ label, value }: { label: string; value: string }) => (
  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
    <p className="text-xs text-muted-foreground mb-1">{label}</p>
    <p className="font-display text-lg font-bold text-foreground">{value}</p>
  </div>
);

export default ProjectChronos;
