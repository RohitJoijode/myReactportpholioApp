import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 text-primary">About Me</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground">
              Passionate about creating innovative solutions and leading development teams
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                With over 4 years of experience in full-stack development, I've had the privilege 
                of working with industry-leading companies to build scalable web applications 
                and innovative digital solutions.
              </p>
              <p className="text-lg leading-relaxed">
                My expertise spans modern Asp.net Core MvC frameworks, cloud architecture, and team 
                leadership. I'm passionate about writing clean, maintainable code and mentoring 
                the next generation of developers.
              </p>
              <p className="text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open source projects, or sharing knowledge through technical blog posts and 
                speaking at conferences.
              </p>
            </div>
            
            <div className="space-y-4">
              <Card className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-xl mb-3 text-primary">Fast Learner</h3>
                  <p className="text-muted-foreground">
                    Quickly adapt to new technologies and frameworks to deliver cutting-edge solutions.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-xl mb-3 text-primary">Team Player</h3>
                  <p className="text-muted-foreground">
                    Collaborate effectively with cross-functional teams to achieve project goals.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-xl mb-3 text-primary">Problem Solver</h3>
                  <p className="text-muted-foreground">
                    Break down complex challenges into manageable solutions with clean architecture.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;