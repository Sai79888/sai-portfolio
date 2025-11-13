import { Card } from "@/components/ui/card";
import { Brain, Code, Lightbulb, TrendingUp } from "lucide-react";

const highlights = [
  {
    icon: Brain,
    title: "AI/ML Expertise",
    description: "Deep Learning, Neural Networks, and Intelligent Systems",
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    description: "Modern web technologies and scalable applications",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Data-driven approach to real-world challenges",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learner",
    description: "Staying updated with latest tech advancements",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-gradient-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          {/* Text Content */}
          <div className="space-y-6 animate-slide-in">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I'm a passionate Computer Science student specializing in Artificial Intelligence
              and Machine Learning at <span className="text-primary font-semibold">SR University, Warangal</span>. 
              With a strong foundation in both theoretical concepts and practical implementation, 
              I focus on developing intelligent systems that solve real-world problems.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              My expertise spans machine learning algorithms, deep learning frameworks, and
              full-stack web development. I'm particularly interested in applications of AI in
              healthcare, emotion detection, and predictive analytics. Through my internship
              at <span className="text-secondary font-semibold">Prodigy InfoTech</span> and various academic projects, 
              I've gained hands-on experience in building production-ready ML models with accuracy rates exceeding 90%.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I believe in continuous learning and staying updated with the latest technological
              advancements. When I'm not coding, I enjoy contributing to open-source projects
              and exploring emerging AI research papers.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((highlight, index) => (
              <Card
                key={highlight.title}
                className="p-6 bg-card border-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <highlight.icon className="w-6 h-6 text-background" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {highlight.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {highlight.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
