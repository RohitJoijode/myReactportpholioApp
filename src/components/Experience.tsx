import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Client :- Motilal Oswal",
    position: "Senior Full Stack Developer",
    location: "Mumbai, Maharashtra",
    period: "02/2024 to 03/2025",
    description: "Designing and implementing Workflows in line with the business Requirement ",
    technologies: ["Angular 16","ASP.NET CORE API", "ASP.NET MVC 5", "ASP.NET Web Form", "SQL Server","TFS"],
    achievements: [
      "Grew user base to 10,000+ users",
      "Reduced page load times by 40%",
      "Learned multiple programming languages"
    ]
  },
  {
    company: "Client :- J M Financial Pvt Ltd",
    position: "Senior Full Stack Developer",
    location: "Borivali , Mumbai",
    period: "03/2023 to 12/2023",
    description: "Developed and maintained MTF(Loan KYC) applications using modern web technologies. Collaborated with UX/UI designers to create intuitive user experiences.",
    technologies: ["Angular 16", "ASP.NET CORE API","SQL Server", "Postman", "GitLab", "Git"],
    achievements: [
      "Grew user base to 10,000+ users",
      "Improved code coverage to 95%",
      "Used CI/CD pipelines"
    ]
  },
  {
    company: "Sudesi Infotech Pvt Ltd",
    position: "Jr Software Developer",
    location: "Turbhe, Navi Mumbai",
    period: "12/2021 to 12/2022",
    description: "Started my professional journey building websites and web applications for Company. Gained experience in Asp.net MVC frameworks and technologies.",
    technologies: ["Boostrap 5", "HTML 5", "javaScript", "JQuery", "ASP.NET MVC 5", "SQL Server"],
    achievements: [
      "Grew user base to 10,000+ users"
    ]
  },
  {
    company: "Syntegrow Solutions LLP",
    position: "Jr Software Developer",
    location: "Santa Cruz, Mumbai",
    period: "11/2020 to 10/2021",
    description: "Joined early-stage startup to build the frontend for a revolutionary HealthCare platform. Worked directly with founders to shape product direction.",
    technologies: ["AngularJs","ASP.NET Mvc","Entity Framework","Boostrap 5","Linq","SQL Server"],
    achievements: [
      "Learned multiple programming languages",
      "Built foundation for full-stack expertise"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 text-primary">Experience</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground">
              A journey through innovative companies and exciting projects
            </p>
          </div>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-1">{exp.position}</h3>
                      <h4 className="text-xl font-semibold text-accent mb-2">{exp.company}</h4>
                    </div>
                    <div className="flex flex-col md:items-end text-muted-foreground">
                      <div className="flex items-center mb-1">
                        <Calendar size={16} className="mr-2" />
                        <span className="font-medium">{exp.period}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin size={16} className="mr-2" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-lg mb-4 leading-relaxed">{exp.description}</p>
                  
                  <div className="mb-4">
                    <h5 className="font-semibold mb-2 text-primary">Key Achievements:</h5>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold mb-3 text-primary">Technologies:</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-smooth">
                          {tech}
                        </Badge>
                      ))}
                    </div>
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

export default Experience;