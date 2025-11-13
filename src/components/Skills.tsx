import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Brain,
  Database,
  Globe,
  Wrench,
  BookOpen,
  Users,
} from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming Languages",
    skills: [
      { name: "Python", level: "Advanced" },
      { name: "Java", level: "Intermediate" },
    ],
  },
  {
    icon: Brain,
    title: "Machine Learning & AI",
    skills: [
      { name: "Scikit-learn", level: "Advanced" },
      { name: "TensorFlow", level: "Intermediate" },
      { name: "Keras", level: "Intermediate" },
      { name: "PyTorch", level: "Basic" },
      { name: "Deep Learning", level: "Intermediate" },
      { name: "LSTM & BERT", level: "Intermediate" },
    ],
  },
  {
    icon: Database,
    title: "Data Science",
    skills: [
      { name: "Pandas", level: "Advanced" },
      { name: "NumPy", level: "Advanced" },
      { name: "Matplotlib", level: "Intermediate" },
      { name: "Seaborn", level: "Intermediate" },
      { name: "Statistical Analysis", level: "Intermediate" },
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    skills: [
      { name: "HTML5", level: "Advanced" },
      { name: "CSS3", level: "Advanced" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "React", level: "Intermediate" },
      { name: "Bootstrap", level: "Intermediate" },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    skills: [
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "VS Code", level: "Advanced" },
      { name: "Google Colab", level: "Advanced" },
      { name: "Jupyter Notebook", level: "Advanced" },
    ],
  },
  {
    icon: BookOpen,
    title: "Computer Science Fundamentals",
    skills: [
      { name: "Data Structures & Algorithms", level: "Intermediate" },
      { name: "Operating Systems", level: "Intermediate" },
      { name: "DBMS", level: "Intermediate" },
      { name: "Computer Networks", level: "Intermediate" },
    ],
  },
  {
    icon: Users,
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", level: "Advanced" },
      { name: "Analytical Thinking", level: "Advanced" },
      { name: "Team Collaboration", level: "Advanced" },
      { name: "Communication", level: "Intermediate" },
    ],
  },
];

const getLevelColor = (level: string) => {
  switch (level) {
    case "Advanced":
      return "bg-primary/20 text-primary border-primary/40";
    case "Intermediate":
      return "bg-secondary/20 text-secondary border-secondary/40";
    default:
      return "bg-muted/20 text-muted-foreground border-muted/40";
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className="p-6 bg-card border-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-3">
                  <category.icon className="w-6 h-6 text-background" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant="secondary"
                    className={`${getLevelColor(skill.level)} border text-xs`}
                  >
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
