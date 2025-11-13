import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, FileText, Calendar, ExternalLink } from "lucide-react";

const accomplishments = [
  {
    type: "Certification",
    icon: Award,
    title: "CCNA - Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "November 2, 2024",
    description: "Foundational networking concepts, protocols, and technologies covering network infrastructure, security, and troubleshooting.",
    link: "/ccna.pdf",
  },
  {
    type: "Patent",
    icon: FileText,
    title: "Innovation in Machine Learning Systems",
    issuer: "Patent Published",
    date: "September 20, 2024",
    description: "Published patent on novel approaches to machine learning system design and implementation for predictive analytics.",
    link: "/oil stain.pdf",
  },
];

export default function Accomplishments() {
  return (
    <section id="accomplishments" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Accomplishments
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {accomplishments.map((accomplishment, index) => (
            <Card
              key={accomplishment.title}
              className="p-6 bg-card border-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <accomplishment.icon className="w-7 h-7 text-background" />
                </div>
                <div className="flex-1">
                  <Badge
                    variant="secondary"
                    className="mb-2 bg-primary/10 text-primary border border-primary/30"
                  >
                    {accomplishment.type}
                  </Badge>
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {accomplishment.title}
                  </h3>
                  <p className="text-sm text-secondary font-semibold mb-2">
                    {accomplishment.issuer}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{accomplishment.date}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {accomplishment.description}
              </p>

              {/* Link */}
              {accomplishment.link && (
                <a
                  href={accomplishment.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary hover:text-secondary transition-colors"
                >
                  <span>View Credential</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
