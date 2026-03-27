import { Link } from "react-router-dom";
import { ArrowLeft, Brain, Database, Server, Monitor, Target, Rocket, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import projectStocknews from "@/assets/project-stocknews.jpg";

const marqueeText1 = "Machine Learning • NLP • Sentiment Analysis • Stock Prediction • Financial News • Time-Series • Scikit-learn • ";
const marqueeText2 = "Machine Learning • NLP • FinBERT • Sentiment Analysis • Time-Series Forecasting • Stock Trends • Prediction API •";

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

const ProjectStockNews = () => {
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
            <Badge variant="outline" className="mb-4 border-primary/40 text-primary">FinTech / Machine Learning</Badge>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight">
              Stock News<br />
              <span className="text-gradient">Analysis System</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-14">
              AI-Powered Stock Movement Prediction Using Financial News — predicting market trends by fusing news sentiment with historical data.
            </p>
          </div>

          {/* Hero Image with bottom fade */}
          <div className="max-w-5xl mx-auto relative">
            <div className="rounded-2xl overflow-hidden border border-border/50 shadow-[0_20px_80px_-20px_hsl(0_72%_51%/0.2)]">
              <img src={projectStocknews} alt="StockNews" className="w-full aspect-[16/9] object-cover" />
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
            <p>StockNews is an end-to-end Machine Learning + Web application that predicts stock movement trends using financial news and historical market data. The project demonstrates the complete lifecycle of an AI product — from data collection and preprocessing, to model training and evaluation, to deployment and visualization in a modern web interface.</p>
            <p>The goal is to show how real-world financial news signals can be combined with market data to build an intelligent decision-support system for stock analysis.</p>
          </Section>

          {/* Problem Statement */}
          <Section icon={<Brain className="w-5 h-5 text-primary" />} title="Problem Statement">
            <p>Financial markets are heavily influenced by news, sentiment, and global events. Manually analyzing thousands of news articles and correlating them with stock price movements is inefficient and error-prone.</p>
            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">This project solves that by:</h4>
            <ul className="space-y-2">
              <li>Automatically processing large volumes of financial news</li>
              <li>Combining them with stock market data</li>
              <li>Training a machine learning model to learn patterns between news and price movements</li>
              <li>Providing predictions and insights through a web-based interface</li>
            </ul>
          </Section>

          {/* Architecture */}
          <Section icon={<Layers className="w-5 h-5 text-primary" />} title="System Architecture">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <StatCard label="Layer 1" value="Data Pipeline" desc="Python-based data collection & preprocessing" />
              <StatCard label="Layer 2" value="ML Training" desc="Model training & evaluation" />
              <StatCard label="Layer 3" value="Backend Logic" desc="Model execution & inference" />
              <StatCard label="Layer 4" value="Frontend" desc="Next.js web UI for visualization" />
            </div>
          </Section>

          {/* Data Pipeline */}
          <Section icon={<Database className="w-5 h-5 text-primary" />} title="Data Pipeline">
            <h4 className="font-display font-semibold text-foreground mb-3">Dataset Preparation</h4>
            <ul className="space-y-2">
              <li>Cleans and preprocesses raw financial news and stock market data</li>
              <li>Handles missing values, formatting issues, and normalization</li>
              <li>Extracts relevant features from text and numerical data</li>
              <li>Outputs a structured dataset ready for training</li>
            </ul>
            <h4 className="font-display font-semibold text-foreground mt-6 mb-3">Dataset Combination</h4>
            <ul className="space-y-2">
              <li>Merges multiple data sources (news + stock prices)</li>
              <li>Aligns data by date/time</li>
              <li>Creates the final training dataset with consistent features and labels</li>
            </ul>
          </Section>

          {/* Model Training */}
          <Section icon={<Brain className="w-5 h-5 text-primary" />} title="Model Training & Testing">
            <ul className="space-y-2">
              <li>Loads the combined dataset and splits into training/testing sets</li>
              <li>Trains a model to learn relationships between news-derived features, historical stock data, and movement labels</li>
              <li>Evaluates using standard metrics (accuracy/loss)</li>
              <li>Saves predictions for further use</li>
              <li>Can be used both for training and inference</li>
            </ul>
          </Section>

          {/* Backend */}
          <Section icon={<Server className="w-5 h-5 text-primary" />} title="Backend Logic">
            <p>The Python backend acts as the model execution layer, responsible for running training pipelines, loading trained models, and generating predictions on unseen data.</p>
            <p className="mt-3">Designed to be run locally for experiments or extended into an API (e.g., FastAPI/Flask) for production use. It bridges the ML model and the web frontend.</p>
          </Section>

          {/* Frontend */}
          <Section icon={<Monitor className="w-5 h-5 text-primary" />} title="Frontend (Next.js)">
            <p>Built using <strong>Next.js + React + CSS</strong>, the frontend provides a clean, modern UI for the project.</p>
            <ul className="space-y-2 mt-4">
              <li>Loading states and layout structure</li>
              <li>Main page presenting project overview, model purpose, and results</li>
              <li>Designed to be extended to fetch predictions from the backend</li>
              <li>Display charts, metrics, and insights</li>
              <li>Show real-time or batch predictions</li>
            </ul>
          </Section>

          {/* Why it matters */}
          <Section icon={<Rocket className="w-5 h-5 text-primary" />} title="Why This Project Matters">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {[
                "Practical application of ML in Finance",
                "Full-stack AI system design",
                "Real-world data preprocessing challenges",
                "Model training, evaluation & deployment",
                "Clean separation of data, model, backend, and frontend",
                "Not just a model — a complete AI product pipeline",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-secondary/30 border border-border">
                  <span className="text-primary mt-0.5">✓</span>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Future Improvements */}
          <Section icon={<Rocket className="w-5 h-5 text-primary" />} title="Future Improvements">
            <ul className="space-y-2">
              <li>Add real-time news fetching APIs</li>
              <li>Deploy model as a FastAPI/Flask service</li>
              <li>Connect frontend to backend for live predictions</li>
              <li>Add interactive charts (price trends, sentiment scores)</li>
              <li>Improve model using NLP techniques (BERT, FinBERT)</li>
              <li>Add backtesting and performance visualization</li>
            </ul>
          </Section>

          {/* Tech Stack */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {["Python", "Pandas", "NumPy", "Scikit-learn", "Next.js", "React", "TypeScript", "CSS"].map((tech) => (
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

const StatCard = ({ label, value, desc }: { label: string; value: string; desc: string }) => (
  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
    <p className="text-xs text-muted-foreground mb-1">{label}</p>
    <p className="font-display text-lg font-bold text-foreground">{value}</p>
    <p className="text-xs text-muted-foreground mt-1">{desc}</p>
  </div>
);

export default ProjectStockNews;
