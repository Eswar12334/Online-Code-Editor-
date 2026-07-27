import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Zap, Globe, Users, Star, Play, Download, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Home = () => {
  const features = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Multi-Language Support',
      description: 'Write HTML, CSS, JavaScript, TypeScript and React all in one place with syntax highlighting and auto-completion.',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Live Preview',
      description: 'See your changes instantly with real-time preview and console output for immediate feedback.',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'No Setup Required',
      description: 'Start coding immediately in your browser. No installation, no configuration, just pure coding.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Share & Collaborate',
      description: 'Share your projects with others and collaborate in real-time with built-in project management.',
    },
  ];

  const stats = [
    { label: 'Active Users', value: '10K+' },
    { label: 'Projects Created', value: '50K+' },
    { label: 'Lines of Code', value: '1M+' },
    { label: 'Templates', value: '25+' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        
        <div className="relative container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              <span className="block">Code Editor</span>
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                Professional Playground
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Build, test, and share your code instantly. Support for HTML, CSS, JavaScript, TypeScript and React 
              with live preview, real-time console, and powerful project management.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button size="lg" asChild className="bg-gradient-primary hover:shadow-glow">
                <Link to="/editor">
                  <Play className="w-5 h-5 mr-2" />
                  Start Coding Now
                </Link>
              </Button>
              
              <Button variant="outline" size="lg" asChild>
                <Link to="/templates">
                  <Star className="w-5 h-5 mr-2" />
                  Browse Templates
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything you need to code
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A complete development environment in your browser with all the tools 
              professionals need to build amazing projects.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-medium transition-shadow duration-300 bg-gradient-card">
                  <CardContent className="p-6">
                    <div className="text-primary mb-4">{feature.icon}</div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to start building?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of developers who use Code Editor to prototype, 
              learn, and share their code with the world.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="bg-gradient-primary hover:shadow-glow">
                <Link to="/editor">
                  <Code className="w-5 h-5 mr-2" />
                  Open Editor
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;