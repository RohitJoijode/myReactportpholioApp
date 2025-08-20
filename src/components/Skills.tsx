import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Cloud, Palette, Users, Zap } from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    title: "Frontend Development",
    skills: ["React", "TypeScript", "Angular 16", "JavaScript", "JQuery", "AJAX"]
  },
  {
    icon: Database,
    title: "Backend Development", 
    skills: ["SQL Server"]
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["AWS","AZURE", "CI/CD","Git"]
  },
  {
    icon: Users,
    title: "Soft Skills",
    skills: ["Team Leadership", "Mentoring", "Agile/Scrum", "Communication", "Problem Solving", "Code Review"]
  },
  {
    icon: Zap,
    title: "Other Technologies",
    skills: ["Postman","REST APIs","Microservices","Git","Git Hub","Testing", "Performance Optimization", "Security", "Analytics"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 text-primary">Skills & Expertise</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground">
              Technical skills and technologies I work with
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-smooth group">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg gradient-primary mr-4 group-hover:shadow-glow transition-smooth">
                      <category.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <Badge 
                        key={i} 
                        variant="outline" 
                        className="border-accent/30 text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
                      >
                        {skill}
                      </Badge>
                    ))}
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

export default Skills;