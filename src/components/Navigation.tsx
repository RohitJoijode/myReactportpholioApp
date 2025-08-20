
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

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
      isScrolled ? 'bg-background/80 backdrop-blur-lg shadow-elegant' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="font-display font-bold text-xl text-primary">
            Rohit Ram Joijode
          </div>
          
          <div className="hidden md:flex space-x-8">
            {/* {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => ( */}
            {['About', 'Experience', 'Skills', 'Contact'].map((item) => ( 
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-muted-foreground hover:text-primary transition-smooth font-medium"
              >
                {item}
              </button>
            ))}
          </div>
          
          <Button 
            onClick={() => downloadResume()}
            className="gradient-primary hover:shadow-glow transition-smooth"
          >
            Download Resume
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;