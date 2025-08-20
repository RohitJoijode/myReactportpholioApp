import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with real-time inventory management, payment processing, and admin dashboard. Built for scalability with microservices architecture.",
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Stripe", "AWS"],
    features: [
      "Real-time inventory tracking",
      "Multi-vendor support",
      "Advanced analytics dashboard",
      "Mobile-responsive design"
    ],
    github: "https://github.com",
    live: "https://example.com",
    image: "🛒"
  },
  {
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates, team collaboration features, and advanced reporting. Used by 500+ teams worldwide.",
    technologies: ["Vue.js", "Express.js", "MongoDB", "Socket.io", "Docker"],
    features: [
      "Real-time collaboration",
      "Advanced project analytics",
      "Custom workflow automation",
      "Integrations with popular tools"
    ],
    github: "https://github.com",
    live: "https://example.com",
    image: "📋"
  },
  {
    title: "Financial Dashboard",
    description: "Comprehensive financial analytics platform for investment firms. Features advanced charting, portfolio management, and risk assessment tools.",
    technologies: ["React", "Python", "Django", "PostgreSQL", "D3.js", "AWS"],
    features: [
      "Real-time market data",
      "Portfolio optimization algorithms",
      "Risk assessment tools",
      "Custom reporting engine"
    ],
    github: "https://github.com",
    live: "https://example.com",
    image: "📊"
  },
  {
    title: "Social Media Analytics",
    description: "AI-powered social media analytics platform that helps brands track engagement, sentiment analysis, and competitor insights across multiple platforms.",
    technologies: ["Next.js", "Python", "TensorFlow", "MongoDB", "Redis", "GCP"],
    features: [
      "AI-powered sentiment analysis",
      "Multi-platform integration",
      "Automated reporting",
      "Competitive intelligence"
    ],
    github: "https://github.com",
    live: "https://example.com",
    image: "📱"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 text-primary">Featured Projects</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground">
              Some of the projects I've worked on recently
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-smooth group">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="text-4xl mr-4 p-3 rounded-lg bg-accent/10">
                      {project.image}
                    </div>
                    <h3 className="text-2xl font-bold text-primary">{project.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-primary">Key Features:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {project.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-primary">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="bg-accent/10 text-accent">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button 
                      size="sm"
                      className="gradient-primary hover:shadow-glow transition-smooth"
                      asChild
                    >
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} className="mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;