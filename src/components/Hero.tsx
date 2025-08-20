import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import { useToast } from "@/hooks/use-toast";
import axios, { AxiosError } from 'axios';
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

//const { toast } = useToast();
const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = async () => {
  try {
    const response = await axios.get(
      'https://localhost:7070/api/Portpholio/DownloadResume',
      {
        responseType: 'blob', // Important for file downloads
        headers: {
          'Content-Type': 'application/json',
          'Username': 'admin', // If using JWT
          'Password': 'admin@123'
        }
      }
    );

    // Create a blob from the response
    const url = window.URL.createObjectURL(new Blob([response.data]));
    
    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Rohit_Ram_Joijode_Resume.pdf');
    
    // Trigger the download
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // toast({
    //   title: "Download started!",
    //   description: "Your resume download has begun.",
    //   variant: "default",
    // });

  } catch (error) {
    // toast({
    //   title: "Error",
    //   description: "Failed to download resume. Please try again.",
    //   variant: "destructive",
    // });
    console.error('Download error:', error);
  }
};

  

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="gradient-subtle absolute inset-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              <span className="text-primary">Rohit Ram</span> Joijode
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Senior Full Stack Developer
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Crafting exceptional digital experiences with modern technologies. 
              Specializing in React, Node.js, and cloud architecture.
            </p>
          </div>
          
          <div className="animate-slide-up flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={() => downloadResume()}
              size="lg"
              className="gradient-primary hover:shadow-glow transition-smooth"
            >
              Download Resume
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              Get In Touch
            </Button>
          </div>
          
          <div className="animate-fade-in flex justify-center space-x-6">
            <a href="https://github.com" className="text-muted-foreground hover:text-primary transition-smooth">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" className="text-muted-foreground hover:text-primary transition-smooth">
              <Linkedin size={24} />
            </a>
            <a href="mailto:alex@example.com" className="text-muted-foreground hover:text-primary transition-smooth">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
      
      <button 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground hover:text-primary transition-smooth animate-float"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
};

export default Hero;