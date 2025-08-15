import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Code, Rocket, Zap, Palette, Camera, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import silverWolfLogo from "/lovable-uploads/11116fc7-c72e-4dc1-bb23-c4c0affc9728.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-background via-background to-wolf-blue/5">
      {/* SEO Meta Tags */}
      <div className="sr-only">
        <p>Custom web app development and design studio helping businesses launch faster, convert better, and scale securely with modern React/Node.js.</p>
      </div>

      {/* 3D Geometric Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large 3D Cubes */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-wolf-blue/20 to-wolf-purple/20 transform rotate-45 rounded-lg shadow-2xl"
          animate={{ 
            y: [0, -20, 0],
            rotateY: [0, 180, 360],
            rotateX: [0, 180, 360] 
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.div
          className="absolute top-1/3 right-16 w-24 h-24 bg-gradient-to-br from-wolf-purple/25 to-wolf-green/20 transform rotate-12 rounded-lg shadow-xl"
          animate={{ 
            y: [0, 15, 0],
            rotateZ: [0, 45, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        <motion.div
          className="absolute bottom-1/3 left-1/4 w-20 h-20 bg-gradient-to-br from-wolf-green/20 to-wolf-blue/25 transform -rotate-12 rounded-lg shadow-lg"
          animate={{ 
            y: [0, -10, 0],
            rotateY: [0, -180, -360] 
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        <motion.div
          className="absolute top-2/3 right-1/3 w-16 h-16 bg-gradient-to-br from-wolf-blue/30 to-wolf-purple/15 transform rotate-45 rounded-lg shadow-md"
          animate={{ 
            y: [0, 25, 0],
            rotateX: [0, 180, 360] 
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />

        {/* Floating Orbs */}
        <motion.div
          className="absolute top-1/4 right-20 w-12 h-12 bg-wolf-green/30 rounded-full blur-sm"
          animate={{ 
            x: [0, 30, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute bottom-1/4 right-10 w-8 h-8 bg-wolf-purple/40 rounded-full blur-sm"
          animate={{ 
            x: [0, -25, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        />

        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-wolf-blue/5 via-transparent to-wolf-purple/5 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-20">

        {/* Main Hero Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Column - Main Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Logo positioned in left column */}
            <motion.div
              className="flex items-center gap-4 mb-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <motion.div
                className="w-16 h-16 md:w-20 md:h-20"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={silverWolfLogo} 
                  alt="Silver Wolf Technologies Logo" 
                  className="w-full h-full object-contain filter drop-shadow-xl"
                />
              </motion.div>
              <div>
                <h3 className="font-orbitron font-bold text-lg text-gradient">SILVER WOLF</h3>
                <p className="text-sm text-muted-foreground">Technologies</p>
              </div>
            </motion.div>

            <div>
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-orbitron font-bold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <span className="text-gradient">WEB DEVELOPMENT</span>
                <br />
                <span className="text-foreground">AGENCY</span>
              </motion.h1>

              <motion.h2 
                className="text-xl md:text-2xl lg:text-3xl font-orbitron font-medium text-gradient mt-4 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                WEB DEVELOPMENT AGENCY
              </motion.h2>

              <motion.p 
                className="text-lg text-muted-foreground leading-relaxed max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                We design and build ROI‑driven web apps and websites for startups and enterprises. 
                Acquire customers, automate workflows, and scale with reliable, maintainable code.
              </motion.p>
            </div>

            {/* Action Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <Button size="lg" className="group shadow-tech bg-gradient-to-r from-wolf-blue to-wolf-purple hover:shadow-xl">
                <Link to="/portfolio" className="flex items-center">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-wolf-blue text-wolf-blue hover:bg-wolf-blue hover:text-white">
                <Link to="/contact">HIRE US</Link>
              </Button>
            </motion.div>

            {/* Tech highlights */}
            <motion.div 
              className="flex flex-wrap gap-4 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <span className="flex items-center gap-2 px-3 py-2 bg-wolf-blue/10 rounded-lg border border-wolf-blue/20">
                <Rocket className="h-4 w-4 text-wolf-blue" />
                <span className="text-wolf-blue font-medium">Faster go‑to‑market</span>
              </span>
              <span className="flex items-center gap-2 px-3 py-2 bg-wolf-purple/10 rounded-lg border border-wolf-purple/20">
                <Zap className="h-4 w-4 text-wolf-purple" />
                <span className="text-wolf-purple font-medium">Conversion‑focused UI</span>
              </span>
              <span className="flex items-center gap-2 px-3 py-2 bg-wolf-green/10 rounded-lg border border-wolf-green/20">
                <Code className="h-4 w-4 text-wolf-green" />
                <span className="text-wolf-green font-medium">Secure, maintainable code</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column - Services & Info Cards */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Services Cards */}
            <div className="grid gap-4">
              <motion.div 
                className="p-6 bg-gradient-card rounded-xl shadow-card border border-wolf-blue/20 hover:shadow-tech transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-wolf-blue/20 rounded-lg">
                    <Globe className="h-8 w-8 text-wolf-blue" />
                  </div>
                  <div>
                    <h3 className="font-orbitron font-bold text-lg mb-1">Web Development</h3>
                    <p className="text-sm text-muted-foreground">React.js, Node.js, TypeScript, MongoDB</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="p-6 bg-gradient-card rounded-xl shadow-card border border-wolf-purple/20 hover:shadow-tech transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-wolf-purple/20 rounded-lg">
                    <Palette className="h-8 w-8 text-wolf-purple" />
                  </div>
                  <div>
                    <h3 className="font-orbitron font-bold text-lg mb-1">Graphic Design</h3>
                    <p className="text-sm text-muted-foreground">Logos, Social Media, Brochures, Business Cards</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="p-6 bg-gradient-card rounded-xl shadow-card border border-wolf-green/20 hover:shadow-tech transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-wolf-green/20 rounded-lg">
                    <Camera className="h-8 w-8 text-wolf-green" />
                  </div>
                  <div>
                    <h3 className="font-orbitron font-bold text-lg mb-1">Video Editing</h3>
                    <p className="text-sm text-muted-foreground">Reels, Intros, Broadcasts, Premium Templates</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Client Tags */}
            <motion.div
              className="p-6 bg-gradient-card rounded-xl shadow-card border border-muted/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <h3 className="font-semibold text-foreground mb-3">Who We Serve:</h3>
              <div className="flex flex-wrap gap-2">
                {["Startups", "Enterprises", "Small Businesses", "Agencies", "Freelancers", "E-commerce"].map((client, index) => (
                  <span key={index} className="px-2 py-1 bg-wolf-blue/10 text-wolf-blue rounded text-xs font-medium border border-wolf-blue/20">
                    {client}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Website Types */}
            <motion.div
              className="p-6 bg-gradient-card rounded-xl shadow-card border border-muted/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <h3 className="font-semibold text-foreground mb-3">Website Types We Create:</h3>
              <div className="flex flex-wrap gap-2">
                {["E-commerce", "SaaS Platforms", "Portfolio Sites", "Corporate Websites", "Landing Pages", "Admin Dashboards"].map((type, index) => (
                  <span key={index} className="px-2 py-1 bg-wolf-purple/10 text-wolf-purple rounded text-xs font-medium border border-wolf-purple/20">
                    {type}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* SEO Keywords */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="text-xs text-muted-foreground/50 leading-relaxed max-w-4xl mx-auto">
            Professional web development services • React.js development • Node.js backend • MongoDB database • 
            Graphic design agency • Logo design • Social media graphics • Video editing services • 
            Creative design studio • Digital marketing materials • Business card design • Template design
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-wolf-blue rounded-full flex justify-center">
          <div className="w-1 h-3 bg-wolf-blue rounded-full mt-2 animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;