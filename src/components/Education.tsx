import { Card } from "@/components/ui/card";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

const education = {
  institution: "SR University",
  degree: "Bachelor of Technology in Computer Science (AIML)",
  duration: "2023 - 2027",
  location: "Warangal, Telangana",
  gpa: "8.0/10",
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Database Management Systems",
    "Computer Networks",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Software Engineering",
  ],
};

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 bg-gradient-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-6 sm:p-8 bg-card border-primary/30 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-background" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                  {education.degree}
                </h3>
                <p className="text-xl text-primary font-semibold mb-3">
                  {education.institution}
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{education.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{education.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>GPA: {education.gpa}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Coursework */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                Relevant Coursework
              </h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {education.coursework.map((course) => (
                  <div
                    key={course}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0" />
                    <span className="text-sm">{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
