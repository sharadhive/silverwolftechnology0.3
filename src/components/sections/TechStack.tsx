import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const TechStack = () => {
  const technologies = [
    {
      category: "Frontend",
      techs: [
        { name: "React.js", icon: "⚛️", color: "text-wolf-blue" },
        { name: "TypeScript", icon: "🔷", color: "text-wolf-blue" },
        { name: "Next.js", icon: "⬛", color: "text-foreground" },
        { name: "Tailwind CSS", icon: "💨", color: "text-wolf-blue" },
        { name: "Material UI", icon: "🎨", color: "text-wolf-purple" },
        { name: "Bootstrap", icon: "🅱️", color: "text-wolf-purple" },
      ]
    },
    {
      category: "Backend",
      techs: [
        { name: "Node.js", icon: "🟢", color: "text-wolf-green" },
        { name: "Express.js", icon: "🚂", color: "text-foreground" },
        { name: "MongoDB", icon: "🍃", color: "text-wolf-green" },
        { name: "TypeScript", icon: "🔷", color: "text-wolf-blue" },
      ]
    },
    {
      category: "Tools & Deployment",
      techs: [
        { name: "Git & GitHub", icon: "📦", color: "text-foreground" },
        { name: "cPanel", icon: "⚙️", color: "text-wolf-silver" },
        { name: "Render", icon: "🚀", color: "text-wolf-purple" },
        { name: "Vercel", icon: "▲", color: "text-foreground" },
      ]
    },
    {
      category: "Design Tools",
      techs: [
        { name: "Photoshop", icon: "🎨", color: "text-wolf-blue" },
        { name: "Illustrator", icon: "✏️", color: "text-wolf-purple" },
        { name: "Canva", icon: "🎪", color: "text-wolf-green" },
        { name: "Premiere Pro", icon: "🎬", color: "text-wolf-purple" },
        { name: "After Effects", icon: "⚡", color: "text-wolf-blue" },
        { name: "Figma", icon: "🔴", color: "text-foreground" },
      ]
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
    hidden: { opacity: 0, y: 20 },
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
            Technology Stack
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leveraging cutting-edge technologies for web development and creative design solutions
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {technologies.map((category, categoryIndex) => (
            <motion.div key={category.category} variants={itemVariants}>
              <Card className="p-6 h-full bg-gradient-card border-border shadow-card hover:shadow-tech transition-smooth">
                <h3 className="text-xl font-orbitron font-semibold mb-6 text-center">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.techs.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + techIndex * 0.05 }}
                      className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-smooth"
                    >
                      <span className="text-2xl">{tech.icon}</span>
                      <span className={`font-medium ${tech.color}`}>
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-card px-6 py-3 rounded-full border border-border">
            <span className="text-sm font-medium text-muted-foreground">
              Full Stack Development
            </span>
            <span className="text-wolf-blue">•</span>
            <span className="text-sm font-medium text-muted-foreground">
              Creative Design
            </span>
            <span className="text-wolf-purple">•</span>
            <span className="text-sm font-medium text-muted-foreground">
              Video Editing
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;