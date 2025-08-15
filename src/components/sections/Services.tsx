import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Code2, 
  Smartphone, 
  Database, 
  Cloud, 
  Settings, 
  Zap,
  ArrowRight,
  Palette,
  Video,
  Camera
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code2,
      title: "Full Stack Development",
      description: "Complete web application development from frontend to backend, including database design and API integration.",
      technologies: ["React", "Node.js", "TypeScript", "MongoDB", "Express"],
      features: ["Custom Development", "API Integration", "Database Design", "Authentication"],
      price: "From $2,000"
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Modern, mobile-first responsive websites that look perfect on all devices and screen sizes.",
      technologies: ["Tailwind CSS", "Bootstrap", "Material-UI", "CSS3", "HTML5"],
      features: ["Mobile-First", "Cross-Browser", "Performance Optimized", "SEO Ready"],
      price: "From $800"
    },
    {
      icon: Database,
      title: "Database Solutions",
      description: "Database design, optimization, and management for scalable and efficient data storage solutions.",
      technologies: ["MongoDB", "PostgreSQL", "MySQL", "Prisma", "Mongoose"],
      features: ["Schema Design", "Performance Tuning", "Data Migration", "Backup Solutions"],
      price: "From $600"
    },
    {
      icon: Cloud,
      title: "Deployment & Hosting",
      description: "Professional deployment and hosting solutions with continuous integration and monitoring.",
      technologies: ["Vercel", "Render", "cPanel", "GitHub Actions", "Docker"],
      features: ["CI/CD Pipeline", "SSL Certificates", "Domain Setup", "Performance Monitoring"],
      price: "From $300"
    },
    {
      icon: Settings,
      title: "Website Modification",
      description: "Enhancement and modification of existing websites with new features and improved functionality.",
      technologies: ["Any Framework", "Legacy Code", "Modern Migration", "Bug Fixes"],
      features: ["Feature Addition", "Bug Fixes", "Performance Boost", "Code Cleanup"],
      price: "From $400"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Speed optimization, SEO improvements, and performance monitoring for maximum efficiency.",
      technologies: ["Lighthouse", "WebVitals", "CDN", "Caching", "Compression"],
      features: ["Speed Optimization", "SEO Enhancement", "Code Splitting", "Image Optimization"],
      price: "From $500"
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Professional graphic design services including logos, brochures, business cards, and social media content.",
      technologies: ["Photoshop", "Illustrator", "Canva", "InDesign", "Figma"],
      features: ["Logo Design", "Brand Identity", "Print Design", "Social Media Graphics"],
      price: "From $200"
    },
    {
      icon: Video,
      title: "Video Editing",
      description: "Creative video editing and motion graphics for social media, promotional content, and broadcast.",
      technologies: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Canva", "CapCut"],
      features: ["Video Editing", "Motion Graphics", "Reels & Shorts", "Intro/Outro Design"],
      price: "From $300"
    },
    {
      icon: Camera,
      title: "Creative Design",
      description: "Complete design solutions for weddings, events, and business marketing materials.",
      technologies: ["Photoshop", "Illustrator", "Canva", "InDesign", "CorelDraw"],
      features: ["Wedding Cards", "Visiting Cards", "Templates", "Event Design"],
      price: "From $150"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4 text-gradient">
            Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive web development and creative design services to bring your digital vision to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Card className="group h-full p-6 bg-gradient-card border-border shadow-card hover:shadow-tech transition-smooth">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:animate-pulse">
                    <service.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-orbitron font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-2 text-wolf-blue">Technologies:</h4>
                  <div className="flex flex-wrap gap-1">
                    {service.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-2 text-wolf-purple">Features:</h4>
                  <div className="space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-xs text-muted-foreground">
                        <span className="w-1 h-1 bg-wolf-green rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-orbitron font-bold text-wolf-blue">
                      {service.price}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      Custom Quote
                    </Badge>
                  </div>
                  <Button className="w-full group">
                    Get Quote
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-card p-8 rounded-2xl border border-border shadow-card">
            <h3 className="text-2xl font-orbitron font-bold mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Every project is unique. Let's discuss your specific requirements and create a tailored solution.
            </p>
            <Button size="lg" className="shadow-tech">
              Schedule Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;