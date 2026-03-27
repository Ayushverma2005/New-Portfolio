import { Link } from "react-router-dom";
import { ArrowLeft, Brain, Database, Server, Monitor, Target, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import projectGenreai from "@/assets/project-genreai.png";

const marqueeText1 = "Deep Learning • CNN • Mel-Spectrograms • TensorFlow • Audio Classification • Real-Time Inference • FastAPI • ";
const marqueeText2 = "Signal Processing • Python • Librosa • Keras • Music AI • Full-Stack ML • Production Pipeline • ";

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

const ProjectGenreAI = () => {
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
            <Badge variant="outline" className="mb-6 border-primary/40 text-primary font-display tracking-wider text-xs">AI / Deep Learning</Badge>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight">
              AI-Powered Music Genre<br />
              <span className="text-gradient">Classification System</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-14">
              A full-stack deep learning application that classifies music tracks into genres in real-time — from signal processing to production deployment.
            </p>
          </div>

          {/* Hero Image with bottom fade */}
          <div className="max-w-5xl mx-auto relative">
            <div className="rounded-2xl overflow-hidden border border-border/50 shadow-[0_20px_80px_-20px_hsl(0_72%_51%/0.2)]">
              <img src={projectGenreai} alt="GenreAI Dashboard" className="w-full aspect-[16/9] object-cover" />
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
            <p>GenreAI is a full-stack artificial intelligence application that automatically classifies music tracks into genres such as Rock, Jazz, Pop, Metal, Electronic, and more. The system uses deep learning to analyze audio signals, extracts meaningful spectral features, and performs real-time inference through a production-grade backend API, all wrapped in a modern, interactive web interface.</p>
            <p>Unlike simple demo projects, GenreAI is designed as a complete ML product pipeline — from data preprocessing and model training to deployment, API serving, and a user-friendly frontend for real-time predictions.</p>
          </Section>

          {/* Dataset */}
          <Section icon={<Database className="w-5 h-5 text-primary" />} title="Dataset & Data Preparation">
            <p>The model is trained using the <strong>GTZAN Music Genre Dataset</strong>, a widely used benchmark dataset in music information retrieval research containing labeled audio samples across multiple genres.</p>
            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Preprocessing Pipeline</h4>
            <ul className="space-y-2">
              <li><strong>Audio Normalization</strong> — All audio samples converted to a fixed sample rate and mono channel.</li>
              <li><strong>Time-Frequency Transformation</strong> — Raw waveforms converted into Mel-Spectrograms using STFT and Mel scaling.</li>
              <li><strong>Log Compression & Scaling</strong> — Spectrograms transformed into log-scale to match human auditory perception.</li>
              <li><strong>Fixed-Size Representation</strong> — Each sample resized/padded to a consistent shape (e.g., 150×150) for CNN input.</li>
              <li><strong>Normalization</strong> — Feature values normalized to improve training stability and convergence.</li>
            </ul>
          </Section>

          {/* Model Architecture */}
          <Section icon={<Brain className="w-5 h-5 text-primary" />} title="Model Architecture">
            <p>GenreAI uses a <strong>Convolutional Neural Network (CNN)</strong> inspired by ResNet-style architectures, optimized for spectrogram-based audio classification.</p>
            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Key Design Choices</h4>
            <ul className="space-y-2">
              <li><strong>Input:</strong> Mel-Spectrogram images (treated as grayscale images)</li>
              <li><strong>Core Layers:</strong> Convolutional layers, Batch normalization, ReLU activations, Pooling layers</li>
              <li><strong>Output:</strong> Softmax output layer for multi-class genre prediction</li>
            </ul>
            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Why CNN for Audio?</h4>
            <p>By treating spectrograms as images, the network can learn rhythmic textures, capture harmonic patterns, and detect frequency distributions unique to each genre — consistently outperforming traditional hand-crafted feature + classical ML pipelines.</p>

            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Results</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <StatCard label="Classification Accuracy" value="~92%" />
              <StatCard label="Loss Function" value="Cross-Entropy" />
              <StatCard label="Optimizer" value="Adam" />
              <StatCard label="Strong Genres" value="Rock, Jazz, Pop" />
            </div>
          </Section>

          {/* Backend */}
          <Section icon={<Server className="w-5 h-5 text-primary" />} title="Backend System">
            <p>The backend is built using <strong>FastAPI</strong>, providing a high-performance, production-ready REST API for serving the trained deep learning model.</p>
            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Key Features</h4>
            <ul className="space-y-2">
              <li>Model loaded once at startup for fast inference</li>
              <li>Accepts audio file uploads (MP3, WAV, OGG, FLAC, M4A)</li>
              <li>Performs audio decoding, feature extraction (Mel-Spectrogram via Librosa), normalization and model inference using TensorFlow/Keras</li>
              <li>Returns structured JSON with predicted genre, confidence score, and top alternatives</li>
              <li>CORS enabled for seamless frontend integration</li>
              <li>Health check endpoint for monitoring</li>
            </ul>

            {/* Flow Diagram */}
            <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border font-mono text-sm text-muted-foreground">
              <p>Client uploads audio file</p>
              <p className="text-primary">↓</p>
              <p>FastAPI receives file (/predict)</p>
              <p className="text-primary">↓</p>
              <p>Audio → Spectrogram → Tensor Input</p>
              <p className="text-primary">↓</p>
              <p>CNN Model Inference</p>
              <p className="text-primary">↓</p>
              <p>JSON Response with Genre + Confidence</p>
            </div>
          </Section>

          {/* Frontend */}
          <Section icon={<Monitor className="w-5 h-5 text-primary" />} title="Frontend Application">
            <p>The frontend is a modern, responsive web interface built with <strong>HTML, Tailwind CSS, and vanilla JavaScript</strong>, focused on usability and visual clarity.</p>
            <ul className="space-y-2 mt-4">
              <li>Clean, modern UI with glassmorphism and mesh gradients</li>
              <li>Dark / Light mode toggle with saved preferences</li>
              <li>Drag-and-drop or browse to upload audio files</li>
              <li>Client-side validation for file type and size</li>
              <li>Real-time status updates during analysis</li>
              <li>Results display with predicted genre, confidence %, and alternatives</li>
              <li>Graceful error handling for backend offline, invalid file, and server errors</li>
            </ul>
          </Section>

          {/* Why it stands out */}
          <Section icon={<Rocket className="w-5 h-5 text-primary" />} title="Why GenreAI Stands Out">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {[
                "Not just a notebook — a deployable ML product",
                "Real-time inference via API",
                "Clean, modern UI for real users",
                "Proper ML pipeline: preprocessing → training → evaluation → serving",
                "Demonstrates ML, Deep Learning, Signal Processing",
                "Full-stack AI deployment",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-secondary/30 border border-border">
                  <span className="text-primary mt-0.5">✓</span>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Tech Stack */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {["Python", "TensorFlow/Keras", "Librosa", "FastAPI", "CNN", "Mel-Spectrograms", "HTML", "Tailwind CSS", "JavaScript"].map((tech) => (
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

export default ProjectGenreAI;
