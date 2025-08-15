import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Play } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration, admin dashboard, and real-time inventory management.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind"],
      type: "Full Stack",
      status: "Deployed",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Payment Processing", "Admin Dashboard", "Real-time Updates"]
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative project management tool with team features, time tracking, and progress analytics.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&q=80",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      type: "Web App",
      status: "In Development",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Team Collaboration", "Time Tracking", "Analytics Dashboard"]
    },
    {
      id: 3,
      title: "Restaurant Website",
      description: "Modern restaurant website with online reservations, menu management, and customer reviews system.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      technologies: ["React", "Express", "Material-UI", "Node.js"],
      type: "Client Project",
      status: "Deployed",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Online Reservations", "Menu Management", "Review System"]
    },
    {
      id: 4,
      title: "Portfolio CMS",
      description: "Content management system for creative professionals with image optimization and SEO features.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      technologies: ["Next.js", "Sanity", "Tailwind", "Vercel"],
      type: "CMS",
      status: "Deployed",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Image Optimization", "SEO Ready", "Easy Content Updates"]
    },
    {
      id: 5,
      title: "Learning Management System",
      description: "Educational platform with course creation, student tracking, and interactive learning modules.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      technologies: ["React", "MongoDB", "Express", "Socket.io"],
      type: "Education",
      status: "Modified",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Course Creation", "Progress Tracking", "Interactive Modules"]
    },
    {
      id: 6,
      title: "Real Estate Platform",
      description: "Property listing website with advanced search, virtual tours, and agent management system.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
      technologies: ["Next.js", "TypeScript", "Prisma", "Tailwind"],
      type: "Enterprise",
      status: "Deployed",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Advanced Search", "Virtual Tours", "Agent Portal"]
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Deployed": return "bg-wolf-green text-black";
      case "In Development": return "bg-wolf-blue text-white";
      case "Modified": return "bg-wolf-purple text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4 text-gradient">
            Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing successful projects, from custom development to client modifications and deployments
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Card className="group h-full bg-gradient-card border-border shadow-card hover:shadow-tech transition-smooth overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                      <Button size="sm" variant="secondary" className="opacity-90">
                        <Play className="h-4 w-4 mr-2" />
                        Demo
                      </Button>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="opacity-90">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="opacity-90">
                          <Github className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Badge className={`absolute top-4 right-4 ${getStatusColor(project.status)}`}>
                    {project.status}
                  </Badge>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-orbitron font-semibold">{project.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      {project.type}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground mb-4 text-sm">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-1 mb-4">
                    {project.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-xs text-muted-foreground">
                        <span className="w-1 h-1 bg-wolf-blue rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Site
                    </Button>
                    <Button size="sm" variant="outline">
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;