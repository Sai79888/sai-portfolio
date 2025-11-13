import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, TrendingUp } from "lucide-react";

const projects = [
  {
    title: "Multi-Model Emotion Detection",
    description:
      "A deep learning-based facial emotion recognition system using LSTM and BERT models to detect human emotions from facial expressions in real-time. The system helps users understand mood changes and emotional patterns.",
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "LSTM", "BERT", "Deep Learning"],
    features: [
      "Real-time facial expression analysis",
      "Multi-model ensemble architecture",
      "Support for 7 emotion categories",
      "Video and image input support",
      "Confidence score reporting",
    ],
    metrics: {
      accuracy: "93%",
      performance: "30 FPS real-time processing",
      capability: "Robust across diverse demographics",
    },
    links: {
      github: "https://github.com/sai1650",
      demo: undefined as string | undefined,
    },
  },
  {
    title: "Human Depression Prediction",
    description:
      "An integrated machine learning system for early detection of depression using multiple algorithms including Linear Regression and Support Vector Machines. The model analyzes behavioral patterns and symptoms to classify mental health status.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "SVM", "Linear Regression"],
    features: [
      "Multi-algorithm ensemble approach",
      "Feature engineering from behavioral data",
      "Cross-validation for model reliability",
      "Confusion matrix and ROC curve analysis",
      "Data preprocessing and normalization",
    ],
    metrics: {
      accuracy: "91%",
      improvement: "Reduced false negatives by 15%",
      approach: "Outperformed individual algorithms",
    },
    links: {
      github: "https://github.com/sai1650",
      demo: undefined as string | undefined,
    },
  },
  {
    title: "House Price Prediction",
    description:
      "A comprehensive machine learning solution for real estate price prediction using Linear Regression. The model analyzes property features to provide accurate price estimates, helping buyers make informed investment decisions.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn", "Jupyter Notebook"],
    features: [
      "Multi-variable regression analysis",
      "Feature selection and importance ranking",
      "Interactive price prediction interface",
      "Location-based market analysis",
      "Data visualization dashboard",
    ],
    metrics: {
      score: "R² score: 0.87",
      accuracy: "Mean Absolute Error: ±5%",
      data: "Processed 15,000+ property records",
    },
    links: {
      github: "https://github.com/sai1650",
      demo: undefined as string | undefined,
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 bg-gradient-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="p-6 bg-card border-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 hover:scale-105 flex flex-col animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className="mb-4">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-primary/10 text-primary border border-primary/30 text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-4 flex-1">
                <h4 className="text-sm font-semibold text-foreground mb-2">Key Features</h4>
                <ul className="space-y-1">
                  {project.features.slice(0, 3).map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                    >
                      <span className="w-1 h-1 bg-secondary rounded-full mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics */}
              <div className="mb-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  <h4 className="text-sm font-semibold text-foreground">Results</h4>
                </div>
                <div className="space-y-1">
                  {Object.values(project.metrics).map((metric, idx) => (
                    <p key={idx} className="text-xs text-muted-foreground">
                      {metric}
                    </p>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  asChild
                >
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </a>
                </Button>
                {project.links.demo && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    asChild
                  >
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
