import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import axios, { AxiosError } from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    emailId: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  
interface ContactFormData {
  name: string;
  emailId: string;
  subject: string;
  message: string;
}

const sendContactMessage = async (formData: ContactFormData) => {
  try {
    const response = await axios.post(
      'https://localhost:7070/api/Portpholio/SaveDataFromPortpholio', 
      formData,
      {
        headers: {
          'Content-Type': 'application/json',
          'Username': 'admin', // If using JWT
          'Password': 'admin@123'
        }
      }
    );
    alert('response');
    console.log(response);
    if(response.data.isSuccess){
     toast({
        title: "Message sent!",
        description: response.data.message,
        variant: "default",
      });
    } else {
       toast({
        title: "Error",
        description: response.data.message,
        variant: "destructive",
      });
    }
   
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to send message');
    }
    throw new Error('Failed to send message');
  }
};

  const handleSubmit = async (e: React.FormEvent) => {
    debugger;
    e.preventDefault();
    //setIsSubmitting(true);
    
    try {
      await sendContactMessage(formData);
      
      setFormData({ name: '', emailId: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : 'Failed to send message',
        variant: "destructive",
      });
    } finally {
      //setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 text-primary">Get In Touch</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground">
              Let's discuss your next project or opportunity
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Card className="shadow-elegant">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-primary">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="transition-smooth focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label htmlFor="emailId" className="block text-sm font-medium mb-2">
                          Email
                        </label>
                        <Input
                          id="emailId"
                          name="emailId"
                          type="email"
                          value={formData.emailId}
                          onChange={handleChange}
                          required
                          className="transition-smooth focus:ring-primary"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium mb-2">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="transition-smooth focus:ring-primary"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="transition-smooth focus:ring-primary"
                      />
                    </div>
                    
                    <Button type="submit" className="w-full gradient-primary hover:shadow-glow transition-smooth">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-8">
              <Card className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg gradient-primary mr-4">
                      <Mail className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Email</h4>
                      <p className="text-muted-foreground">rohitjoijode122@gmail.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg gradient-primary mr-4">
                      <Phone className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Phone</h4>
                      <p className="text-muted-foreground">+91 8108781487</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg gradient-primary mr-4">
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Location</h4>
                      <p className="text-muted-foreground">Mumbai,Maharashtra</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="shadow-elegant hover:shadow-glow transition-smooth">
                <CardContent className="p-8">
                  <h4 className="font-semibold text-primary mb-4">Follow Me</h4>
                  <div className="flex space-x-4">
                    <a 
                      href="https://github.com" 
                      className="p-3 rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
                    >
                      <Github size={20} />
                    </a>
                    <a 
                      href="https://linkedin.com" 
                      className="p-3 rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
                    >
                      <Linkedin size={20} />
                    </a>
                    <a 
                      href="https://twitter.com" 
                      className="p-3 rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
                    >
                      <Twitter size={20} />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;