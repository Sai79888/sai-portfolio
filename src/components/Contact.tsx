import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Github, Linkedin, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "gaddamsai7989@gmail.com",
   href: "https://mail.google.com/mail/?view=cm&fs=1&to=gaddamsai7989@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7989726252",
    href: "tel:+917989726252",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Khammam, Telangana, India",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
   value: "sai1650",
   href: "https://github.com/sai1650",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
   value: "sai-gaddam-8095b12a1",
   href: "https://www.linkedin.com/in/sai-gaddam-8095b12a1/",
  },
  {
    icon: Code2,
    label: "LeetCode",
   value: "sai_7989",
   href: "https://leetcode.com/u/sai_7989/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-gradient-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-4 animate-slide-in">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Contact Information
            </h3>
            {contactInfo.map((info, index) => (
              <Card
                key={info.label}
                className="p-4 bg-card border-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300"
              >
                {info.href ? (
                  <a
                    href={info.href}
                    className="flex items-center gap-4 group"
                    onClick={(e) => {
                      try {
                        // For Phone, copy the number to clipboard as a desktop-friendly fallback
                        if (info.label === "Phone") {
                          e.preventDefault();
                          if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
                            navigator.clipboard.writeText(info.value as string).catch(() => {
                              /* ignore clipboard failures */
                            });
                          }
                          // Attempt to open the tel: link (mobile will open dialer)
                          window.open(info.href as string, "_self");
                        }
                      } catch (err) {
                        // silent fail
                      }
                    }}
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <info.icon className="w-6 h-6 text-background" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {info.label}
                      </p>
                      <p className="text-foreground font-medium">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-background" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {info.label}
                      </p>
                      <p className="text-foreground font-medium">
                        {info.value}
                      </p>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Social Links */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Connect With Me
            </h3>
            {socialLinks.map((social) => (
              <Card
                key={social.label}
                className="p-4 bg-card border-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300"
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <social.icon className="w-6 h-6 text-background" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">
                      {social.label}
                    </p>
                    <p className="text-foreground font-medium">
                      @{social.value}
                    </p>
                  </div>
                </a>
              </Card>
            ))}

            {/* CTA */}
            <Card className="p-6 bg-gradient-primary border-0 mt-8">
              <h4 className="text-xl font-bold text-background mb-2">
                Let's Work Together!
              </h4>
              <p className="text-background/80 mb-4 text-sm">
                Have a project in mind? Let's discuss how we can work together.
              </p>
              <Button
                variant="secondary"
                size="lg"
                className="w-full bg-background text-primary hover:bg-background/90"
                asChild
              >
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=gaddamsai7989@gmail.com" target="_blank" rel="noopener noreferrer">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
