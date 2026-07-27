import { motion } from 'framer-motion';
import { Code, Users, Zap, Heart, Github, Globe, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Multi-Language Support",
      description: "Write and test HTML, CSS, and JavaScript code in a single environment with live preview."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-Time Preview",
      description: "See your changes instantly with our live preview feature. No need to refresh or reload."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Project Management",
      description: "Save, organize, and manage your coding projects with our intuitive project dashboard."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Made with Love",
      description: "Built by developers, for developers. We understand your needs and workflow."
    }
  ];

  const team = [
    {
      name: "Development Team",
      role: "Full Stack Engineers",
      description: "Passionate developers creating tools for the coding community."
    },
    {
      name: "Design Team", 
      role: "UI/UX Designers",
      description: "Crafting beautiful and intuitive user experiences."
    },
    {
      name: "Community",
      role: "Beta Testers & Contributors",
      description: "Our amazing community helping us improve every day."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          About Code Editor
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Code Editor is a modern, browser-based coding playground designed to make web development 
          accessible, fun, and efficient. Our mission is to provide developers with the tools they 
          need to create, learn, and share code seamlessly.
        </p>
      </motion.div>

      {/* Mission Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-16"
      >
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            To democratize coding by providing a powerful, accessible platform where anyone can 
            write, test, and share code without barriers. We believe that great ideas shouldn't 
            be limited by complex setups or expensive tools.
          </p>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-12">What Makes Us Special</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card className="h-full text-center hover:shadow-medium transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto mb-4 text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <Card className="text-center hover:shadow-medium transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <p className="text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Technology Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mb-16"
      >
        <div className="bg-muted/50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-6">Built with Modern Technology</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Code Editor is built using the latest web technologies to ensure a fast, 
            reliable, and enjoyable coding experience.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['React', 'TypeScript', 'Tailwind CSS', 'Monaco Editor', 'Vite', 'Framer Motion'].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.05 }}
                className="bg-background px-4 py-2 rounded-full border shadow-sm"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Have questions, suggestions, or need support? Send us an email and we'll get back to you!
        </p>
        <div className="flex justify-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => {
              const subject = encodeURIComponent('Code Editor - Support Request');
              const body = encodeURIComponent(`Hello Admin,

My Name: [Your Name]
My Email: [Your Email]
Problem Description: [Please describe your issue or question here]

Best regards,`);
              window.open(`https://mail.google.com/mail/?view=cm&to=satishvadlamuri1@gmail.com&su=${subject}&body=${body}`, '_blank');
            }}
          >
            <Mail className="w-5 h-5 mr-2" />
            Contact Admin
          </Button>
        </div>
      </motion.section>
    </div>
  );
};

export default About;