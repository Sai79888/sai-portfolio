import { Github, Linkedin, Mail, Phone, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { icon: Github, href: "https://github.com/sai1650", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/sai-gaddam-8095b12a1/", label: "LinkedIn" },
  { icon: Code2, href: "https://leetcode.com/u/sai_7989/", label: "LeetCode" },
  { icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=gaddamsai7989@gmail.com", label: "Email" },
];

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-dark">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          {/* Avatar */}
          <div className="mb-8 inline-block">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-primary flex items-center justify-center text-4xl sm:text-5xl font-bold text-background shadow-glow-primary overflow-hidden">
              <img src="/my-img.jpg" alt="Sai Gaddam" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Sai Gaddam
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-foreground mb-6 font-semibold">
            Machine Learning Engineer | AI Enthusiast
          </p>
          <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Passionate about building intelligent systems that solve real-world problems.
            Specializing in AI/ML, Deep Learning, and Full-Stack Development.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="lg" onClick={scrollToProjects}>
              View My Work
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/sai resume.pdf" target="_blank" rel="noopener noreferrer">
                View Resume
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group"
                aria-label={social.label}
              >
                <div className="p-3 rounded-full bg-card border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110 hover:shadow-glow-primary">
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
