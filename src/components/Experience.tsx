import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Briefcase } from "lucide-react";

const experience = {
  company: "Prodigy InfoTech",
  role: "Machine Learning Intern",
  duration: "June 2024 - July 2024",
  location: "Mumbai, India",
  type: "Remote",
  responsibilities: [
    "Developed housing cost prediction model using Linear Regression with high accuracy",
    "Built predictive models based on features: bedrooms, bathrooms, square footage, and location",
    "Achieved significant accuracy in price predictions, eliminating need for broker intermediaries",
    "Provided data-driven insights for real estate investors and buyers",
    "Worked with datasets containing 10,000+ property records",
    "Implemented feature engineering and data preprocessing techniques",
  ],
  technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Linear Regression", "Data Analysis"],
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-6 sm:p-8 bg-card border-primary/30 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                  {experience.role}
                </h3>
                <p className="text-xl text-primary font-semibold mb-3">
                  {experience.company}
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{experience.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    <span>{experience.type}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-foreground mb-3">Key Responsibilities & Achievements</h4>
              <ul className="space-y-2">
                {experience.responsibilities.map((responsibility, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
