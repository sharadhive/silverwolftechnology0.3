import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, User, Code2, Palette, Video, Briefcase } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Divakar",
      role: "Creative Designer",
      experience: "3+ Years",
      avatar: "/lovable-uploads/3e894869-f929-465a-a9e3-b4d19a94be22.png",
      skills: ["Photoshop", "Illustrator", "Canva", "Premiere Pro", "After Effects"],
      specialties: ["Logo Design", "Social Media", "Video Editing", "Brochures"],
      portfolioUrl: "https://www.behance.net/divakardesigner01",
      description: "Expert in graphic design and video editing with premium quality output and fast turnaround."
    },
    {
      id: 2,
      name: "Alex Rodriguez",
      role: "Full Stack Developer",
      experience: "5+ Years",
      avatar: "",
      skills: ["React.js", "Node.js", "TypeScript", "MongoDB", "Next.js"],
      specialties: ["Web Apps", "APIs", "Database Design", "UI/UX"],
      portfolioUrl: "#",
      description: "Senior developer specializing in modern web technologies and scalable solutions."
    },
    {
      id: 3,
      name: "Sarah Chen",
      role: "UI/UX Designer & Frontend Developer",
      experience: "4+ Years",
      avatar: "",
      skills: ["Figma", "React", "CSS", "JavaScript", "Adobe XD"],
      specialties: ["User Interface", "Responsive Design", "Prototyping", "Animation"],
      portfolioUrl: "#",
      description: "Creative developer bridging design and code for exceptional user experiences."
    }
  ];

  const CodeAnimation = () => (
    <motion.div 
      className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      {/* Floating code symbols */}
      <motion.div
        className="absolute top-10 left-[10%] text-wolf-blue/20 text-2xl font-mono"
        animate={{ y: [0, -20, 0], rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        &lt;/&gt;
      </motion.div>
      <motion.div
        className="absolute top-32 right-[15%] text-tech-purple/20 text-xl font-mono"
        animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      >
        {'{ }'}
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-[20%] text-neon-green/20 text-lg font-mono"
        animate={{ rotate: [0, 180, 360], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
      >
        [ ]
      </motion.div>
      <motion.div
        className="absolute top-1/2 right-[30%] text-wolf-blue/15 text-sm font-mono"
        animate={{ y: [0, -30, 0], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
      >
        function()
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-[10%] text-tech-purple/15 text-lg font-mono"
        animate={{ x: [0, -20, 0], rotate: [0, -180, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 3 }}
      >
        =&gt;
      </motion.div>
    </motion.div>
  );

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card relative">
      <CodeAnimation />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              className="flex items-center space-x-2"
              animate={{ 
                textShadow: [
                  "0 0 10px hsl(var(--wolf-blue) / 0.5)",
                  "0 0 20px hsl(var(--tech-purple) / 0.5)",
                  "0 0 10px hsl(var(--wolf-blue) / 0.5)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Code2 className="h-8 w-8 text-wolf-blue" />
              <span className="text-4xl font-mono text-gradient font-bold">
                &lt;Team /&gt;
              </span>
              <Palette className="h-8 w-8 text-tech-purple" />
            </motion.div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-gradient mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Talented professionals combining <span className="text-wolf-blue font-semibold">cutting-edge development</span> with 
            <span className="text-tech-purple font-semibold"> creative design excellence</span> to deliver exceptional results.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="bg-gradient-card border-border/50 hover:border-primary/30 transition-smooth h-full group overflow-hidden relative">
                {/* Card Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-wolf-blue/5 via-transparent to-tech-purple/5 opacity-0 group-hover:opacity-100 transition-smooth" />
                
                <CardContent className="p-6 relative z-10">
                  {/* Avatar and Basic Info */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="relative">
                      <Avatar className="h-16 w-16 border-2 border-primary/20 group-hover:border-primary/50 transition-smooth">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback className="bg-gradient-primary text-primary-foreground font-bold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-neon-green rounded-full border-2 border-background" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-orbitron font-bold text-lg text-foreground group-hover:text-gradient transition-smooth">
                        {member.name}
                      </h3>
                      <p className="text-sm text-primary font-medium">{member.role}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Briefcase className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{member.experience}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {member.description}
                  </p>

                  {/* Skills */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
                      <Code2 className="h-3 w-3 mr-1" />
                      Skills
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {member.skills.map((skill) => (
                        <Badge 
                          key={skill} 
                          variant="secondary" 
                          className="text-xs bg-wolf-blue/10 text-wolf-blue border-wolf-blue/20 hover:bg-wolf-blue/20 transition-smooth"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
                      <Palette className="h-3 w-3 mr-1" />
                      Specialties
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.map((specialty) => (
                        <Badge 
                          key={specialty} 
                          variant="outline" 
                          className="text-xs border-tech-purple/30 text-tech-purple hover:bg-tech-purple/10 transition-smooth"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Portfolio Button */}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full group/btn border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                    onClick={() => member.portfolioUrl !== '#' && window.open(member.portfolioUrl, '_blank')}
                    disabled={member.portfolioUrl === '#'}
                  >
                    <User className="h-4 w-4 mr-2" />
                    {member.portfolioUrl === '#' ? 'Portfolio Coming Soon' : 'View Portfolio'}
                    {member.portfolioUrl !== '#' && (
                      <ExternalLink className="h-3 w-3 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Coding Stats */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {[
            { label: "Projects Completed", value: "150+", icon: Code2 },
            { label: "Design Assets Created", value: "500+", icon: Palette },
            { label: "Video Projects", value: "80+", icon: Video },
            { label: "Happy Clients", value: "50+", icon: User }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-4 bg-gradient-card rounded-lg border border-border/50"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <stat.icon className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-orbitron font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;