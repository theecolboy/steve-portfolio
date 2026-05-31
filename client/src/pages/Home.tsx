import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Code2, Palette, Zap } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Modern Professional Minimalist
 * - Navy blue (#1a2332) and teal (#00d4ff) color palette
 * - Clean typography with Poppins headings and Inter body
 * - Geometric accents and smooth animations
 * - Professional yet contemporary aesthetic
 */

export default function Home() {
  const [activeTab, setActiveTab] = useState("frontend");

  const skills = {
    frontend: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "React.js", level: 92 },
      { name: "Vite", level: 88 },
      { name: "Responsive Design", level: 93 },
    ],
    backend: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 87 },
      { name: "REST APIs", level: 89 },
      { name: "Authentication Systems", level: 85 },
    ],
    database: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 87 },
      { name: "PostgreSQL", level: 86 },
      { name: "Firebase", level: 82 },
    ],
    additional: [
      { name: "UI/UX Design", level: 88 },
      { name: "Git & GitHub", level: 90 },
      { name: "Website Deployment", level: 89 },
      { name: "System Design", level: 84 },
    ],
  };

  const projects = [
    {
      title: "House Management System",
      description: "A comprehensive rental and property management platform featuring tenant management, rent tracking, maintenance requests, and financial reporting.",
      tags: ["Full-Stack", "React", "Node.js", "MongoDB"],
    },
    {
      title: "Project Management System",
      description: "A professional task and project management solution designed to improve team collaboration and productivity.",
      tags: ["React", "Express", "Database", "Real-time"],
    },
    {
      title: "Forex Trading Platform",
      description: "A modern trading platform featuring live market charts, trading signals, economic news, candlestick pattern analysis, and educational resources.",
      tags: ["React", "Charts", "APIs", "Real-time Data"],
    },
    {
      title: "Portfolio Websites",
      description: "Development of responsive personal and business portfolio websites with modern user interfaces.",
      tags: ["React", "Responsive", "UI/UX", "Deployment"],
    },
    {
      title: "Mesh Collection E-Commerce",
      description: "A fashion-focused online store with product management, customer engagement, and responsive design.",
      tags: ["E-Commerce", "React", "Payment", "Inventory"],
    },
    {
      title: "Church Management Solutions",
      description: "Professional websites and digital platforms for churches, ministries, and community organizations.",
      tags: ["Web Design", "CMS", "Community", "Responsive"],
    },
  ];

  const services = [
    { icon: Code2, title: "Custom Website Development", description: "Tailored web solutions built with modern technologies" },
    { icon: Zap, title: "Full-Stack Applications", description: "Complete end-to-end web application development" },
    { icon: Palette, title: "UI/UX Design", description: "Beautiful and functional user interface design" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">SK</div>
          <div className="hidden md:flex gap-8">
            <a href="#skills" className="text-foreground hover:text-accent transition-colors">Skills</a>
            <a href="#projects" className="text-foreground hover:text-accent transition-colors">Projects</a>
            <a href="#services" className="text-foreground hover:text-accent transition-colors">Services</a>
            <a href="#contact" className="text-foreground hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight">
                  Stephen Ndungu Kamande
                </h1>
                <p className="text-xl text-accent font-semibold">Software Developer | Web Designer | Digital Creator</p>
              </div>
              
              <p className="text-lg text-foreground/80 leading-relaxed">
                I specialize in designing and developing modern web applications, business management systems, and digital solutions that help businesses and individuals achieve their goals.
              </p>

              <p className="text-base text-foreground/70 italic">
                "Transforming Ideas into Powerful Digital Solutions Through Innovation and Technology."
              </p>

              <div className="flex gap-4 pt-4">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8">Get In Touch</Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 px-8">View Work</Button>
              </div>

              <div className="flex gap-6 pt-4">
                <a href="https://instagram.com/colboykenya" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-accent transition-colors">
                  Instagram
                </a>
                <a href="https://tiktok.com/@theecolboykenya" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-accent transition-colors">
                  TikTok
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl blur-2xl" />
              <img 
                src="/manus-storage/pasted_file_dtjywy_image_12f3901b.png"
                alt="Stephen Ndungu Kamande"
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Developer Image */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 md:order-1">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663702425039/jauxGBRwKMk5V9N5e4riqk/programmer-working-npWiuK2FNXGTVWG88P3z6J.webp"
                alt="Developer at work"
                className="rounded-2xl shadow-lg w-full h-auto object-cover"
              />
            </div>

            {/* Content */}
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-primary">About Me</h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                With expertise in both frontend and backend development, I focus on creating responsive, user-friendly, and scalable applications using modern technologies. I'm passionate about solving complex problems and delivering exceptional digital experiences.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Based in Nairobi, Kenya, I work with businesses and individuals to transform their ideas into powerful digital solutions. My approach combines technical excellence with creative design thinking.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="space-y-2">
                  <p className="font-semibold text-primary">Full-Stack Developer</p>
                  <p className="text-foreground/70">Frontend & Backend</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-primary">UI/UX Designer</p>
                  <p className="text-foreground/70">Modern Interfaces</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Technical Skills</h2>
            <p className="text-lg text-foreground/70">Expertise across modern web technologies</p>
          </div>

          {/* Skill Categories Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(skills).map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  activeTab === category
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white text-primary border-2 border-primary hover:bg-primary/5"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {skills[activeTab as keyof typeof skills].map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground">{skill.name}</span>
                  <span className="text-sm text-accent font-bold">{skill.level}%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workspace Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div>
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663702425039/jauxGBRwKMk5V9N5e4riqk/computer-workspace-cWaMtTzBJrbcBixkJeYaw6.webp"
                alt="Modern development workspace"
                className="rounded-2xl shadow-lg w-full h-auto object-cover"
              />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-primary">My Development Approach</h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                I believe in creating solutions that are not just functional, but also beautiful and intuitive. Every project is an opportunity to combine cutting-edge technology with thoughtful design.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground/80">Modern tech stack with React, Node.js, and databases</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground/80">Responsive design that works on all devices</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground/80">Performance optimization and clean code practices</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground/80">Continuous support and maintenance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Featured Projects</h2>
            <p className="text-lg text-foreground/70">Showcasing my latest work and expertise</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-border hover:border-accent overflow-hidden">
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Services</h2>
            <p className="text-lg text-foreground/70">What I can help you with</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="p-8 text-center hover:shadow-lg transition-all duration-300 border-border hover:border-accent group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg group-hover:bg-accent/10 transition-colors mb-6">
                    <Icon className="w-8 h-8 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                  <p className="text-foreground/70">{service.description}</p>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-primary to-primary/80 rounded-xl text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to start your project?</h3>
            <p className="mb-6 text-white/90">Let's discuss how I can help bring your ideas to life</p>
            <Button className="bg-white text-primary hover:bg-white/90">Schedule a Consultation</Button>
          </div>
        </div>
      </section>

      {/* Developer Image Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Passionate About Code</h2>
            <p className="text-lg text-foreground/70">Dedicated to building exceptional digital solutions</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663702425039/jauxGBRwKMk5V9N5e4riqk/developer-coding-24giVLMbAvhK7gfw7DcNHp.webp"
              alt="Developer coding"
              className="rounded-2xl shadow-lg w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Get In Touch</h2>
            <p className="text-lg text-foreground/70">Let's connect and discuss your next project</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
            <a href="mailto:kamandestephen31@gmail.com" className="group">
              <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 border-border hover:border-accent h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors mb-6">
                  <Mail className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-bold text-primary mb-2">Email</h3>
                <p className="text-foreground/70 break-all">kamandestephen31@gmail.com</p>
              </Card>
            </a>

            <a href="tel:+254759810269" className="group">
              <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 border-border hover:border-accent h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors mb-6">
                  <Phone className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-bold text-primary mb-2">Phone</h3>
                <p className="text-foreground/70">+254 759 810269</p>
              </Card>
            </a>

            <div className="group">
              <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 border-border hover:border-accent h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors mb-6">
                  <MapPin className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-bold text-primary mb-2">Location</h3>
                <p className="text-foreground/70">Nairobi, Kenya</p>
              </Card>
            </div>
          </div>

          <div className="text-center">
            <div className="flex justify-center gap-6 mb-8">
              <a href="https://instagram.com/colboykenya" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-semibold">
                <span>Instagram</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com/@theecolboykenya" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-semibold">
                <span>TikTok</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/80">© 2026 Stephen Ndungu Kamande. All Rights Reserved.</p>
          <p className="text-white/60 text-sm mt-2">Transforming Ideas into Powerful Digital Solutions</p>
        </div>
      </footer>
    </div>
  );
}
