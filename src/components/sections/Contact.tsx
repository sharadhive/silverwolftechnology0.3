import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  Github,
  Linkedin,
  Twitter
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "contact@silverwolf.tech",
      color: "text-wolf-blue"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      color: "text-wolf-green"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Remote Worldwide",
      color: "text-wolf-purple"
    },
    {
      icon: Clock,
      label: "Response Time",
      value: "Within 24 hours",
      color: "text-wolf-silver"
    }
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", url: "#", color: "hover:text-foreground" },
    { icon: Linkedin, label: "LinkedIn", url: "#", color: "hover:text-wolf-blue" },
    { icon: Twitter, label: "Twitter", url: "#", color: "hover:text-wolf-blue" }
  ];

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
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your project to life? Get in touch and let's discuss how we can help you achieve your goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-gradient-card border-border shadow-card">
              <h3 className="text-2xl font-orbitron font-semibold mb-6">
                Send a Message
              </h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      First Name
                    </label>
                    <Input placeholder="John" className="bg-background/50" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Last Name
                    </label>
                    <Input placeholder="Doe" className="bg-background/50" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Email Address
                  </label>
                  <Input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="bg-background/50" 
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Project Type
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {["Web Development", "E-commerce", "Mobile App", "API Development", "Other"].map((type) => (
                      <Badge 
                        key={type} 
                        variant="outline" 
                        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-smooth"
                      >
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell us about your project..." 
                    className="min-h-[120px] bg-background/50"
                  />
                </div>

                <Button className="w-full shadow-tech group">
                  <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-orbitron font-semibold mb-6">
                Get in Touch
              </h3>
              <p className="text-muted-foreground mb-8">
                Whether you need a complete web application, website modifications, 
                or just have questions about your project, we're here to help.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-4 bg-gradient-card border-border shadow-card hover:shadow-tech transition-smooth">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg bg-muted/50 ${info.color}`}>
                        <info.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {info.label}
                        </p>
                        <p className="font-medium">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 rounded-lg bg-gradient-card border border-border shadow-card hover:shadow-tech transition-smooth ${social.color}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <Card className="p-6 bg-gradient-card border-border shadow-card">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-3 h-3 bg-wolf-green rounded-full animate-pulse"></div>
                <span className="font-semibold text-wolf-green">Available for Projects</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Currently accepting new projects. Next available slot: 
                <span className="text-foreground font-medium ml-1">
                  Next Week
                </span>
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;