import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Palette, 
  Zap, 
  ArrowUpRight,
  Menu,
  X,
  Phone,
  MapPin,
  Globe,
  Layers,
  Cpu,
  Smartphone
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  image: string;
  link: string;
}

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Sage Mountain",
    category: "CMS Development",
    description: "A comprehensive WordPress solution featuring custom UI/UX design and complex GSAP animations for a premium user experience.",
    deliverables: ["UI/UX Design", "GSAP Animation", "WordPress as CMS"],
    image: "https://picsum.photos/seed/sage/800/600",
    link: "https://sageonthemountain.uk/"
  },
  {
    id: 2,
    title: "AirHive.io",
    category: "Custom WordPress",
    description: "Advanced WordPress implementation using Advanced Custom Fields (ACF) to provide a flexible and scalable content management system.",
    deliverables: ["UI/UX Design", "GSAP Animation", "Custom WordPress (ACF)"],
    image: "https://picsum.photos/seed/airhive/800/600",
    link: "https://www.airhive.io/"
  },
  {
    id: 3,
    title: "Low Country Littles",
    category: "E-commerce",
    description: "A high-end Shopify revamp focused on enhancing the visual identity and streamlining the customer journey.",
    deliverables: ["UI/UX Design", "Custom Shopify Revamp"],
    image: "https://picsum.photos/seed/littles/800/600",
    link: "https://lowcountrylittles.com/"
  },
  {
    id: 4,
    title: "Field Logix",
    category: "Website Migration",
    description: "Complete redesign and migration to WordPress CMS, ensuring SEO integrity and improved site performance.",
    deliverables: ["Custom Redesign", "WordPress as CMS", "URL Migration"],
    image: "https://picsum.photos/seed/field/800/600",
    link: "https://fieldlogix.com/"
  },
  {
    id: 5,
    title: "Xtreaminternet",
    category: "UI/UX Design",
    description: "Modern, high-speed interface design for an internet service provider, built on a robust WordPress foundation.",
    deliverables: ["UI/UX Design", "WordPress as CMS"],
    image: "https://picsum.photos/seed/xtream/800/600",
    link: "https://xtreaminternet.com/"
  },
  {
    id: 6,
    title: "Jakes Fire Works",
    category: "CMS Solutions",
    description: "A visually explosive design for a major fireworks retailer, utilizing WordPress for easy inventory and content management.",
    deliverables: ["UI/UX Design", "WordPress as CMS"],
    image: "https://picsum.photos/seed/jakes/800/600",
    link: "https://www.jakesfireworks.com/"
  }
];

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "UI/UX Development - Team Lead",
    company: "Coding Pixel",
    period: "2019 — Present",
    description: "Leading the front-end department to deliver high-quality, user-centric web solutions.",
    bullets: [
      "Led a team of 5 junior front-end developers, overseeing the design and development of responsive, user-friendly web interfaces across 30+ projects.",
      "Provided mentorship, conducted code reviews, and ensured adherence to UI/UX best practices and performance standards.",
      "Managed Projects, Collaborated with designers and backend teams to deliver pixel-perfect, scalable solutions using WordPress, JavaScript, GSAP, and modern front-end frameworks."
    ]
  },
  {
    id: 2,
    role: "Front-End Developer",
    company: "Coding Pixel",
    period: "2020 — 2023",
    description: "Focused on delivering precision-engineered web experiences for diverse clients.",
    bullets: [
      "Contributed to cross-functional projects involving WordPress and Shopify, focusing on clean code and enhanced user experience.",
      "Understand Project Requirements and deliver on project timelines with precision and consistency."
    ]
  },
  {
    id: 3,
    role: "Front-End Intern",
    company: "Coding Pixel",
    period: "2019",
    description: "Foundational experience in professional web development and component architecture.",
    bullets: [
      "Supported senior developers in building UI components, debugging code, and optimizing front-end performance.",
      "Gained hands-on experience with WordPress and version control systems like Git."
    ]
  }
];

const SKILLS = [
  { name: "WordPress / CMS", level: 98 },
  { name: "JavaScript / jQuery", level: 95 },
  { name: "HTML5 / CSS3 / Bootstrap", level: 98 },
  { name: "GSAP Animation", level: 90 },
  { name: "Figma to HTML/CSS", level: 95 },
  { name: "Shopify Expert", level: 95 },
];

const SERVICES = [
  {
    title: "UI/UX Design",
    description: "Creating intuitive, user-centric designs that balance aesthetic beauty with functional clarity.",
    icon: <Palette size={24} />
  },
  {
    title: "CMS Development",
    description: "Specializing in WordPress and Shopify solutions that empower clients to manage their content effortlessly.",
    icon: <Globe size={24} />
  },
  {
    title: "Website Migration",
    description: "Seamlessly moving platforms while maintaining SEO rankings, data integrity, and performance.",
    icon: <Layers size={24} />
  },
  {
    title: "Performance Optimization",
    description: "Ensuring lightning-fast load times and smooth interactions across all devices and browsers.",
    icon: <Zap size={24} />
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: isHomePage ? '#work' : '/#work' },
    { name: 'Services', href: isHomePage ? '#services' : '/#services' },
    { name: 'Experience', href: isHomePage ? '#experience' : '/#experience' },
    { name: 'Skills', href: isHomePage ? '#skills' : '/#skills' },
    { name: 'CV', href: '/cv' },
    { name: 'Contact', href: isHomePage ? '#contact' : '/#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link 
          to="/"
          className="text-xl font-serif font-bold tracking-tight"
        >
          WZ<span className="text-accent">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {link.href.startsWith('#') || (link.href.startsWith('/#') && isHomePage) ? (
                <a
                  href={link.href}
                  className="text-sm font-medium hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  to={link.href}
                  className="text-sm font-medium hover:text-accent transition-colors"
                >
                  {link.name}
                </Link>
              )}
            </motion.div>
          ))}
          <Link
            to="/cv"
            className="px-5 py-2 bg-ink text-bg rounded-full text-sm font-medium hover:bg-accent transition-colors"
          >
            Download CV
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass absolute top-full left-0 right-0 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                link.href.startsWith('#') || (link.href.startsWith('/#') && isHomePage) ? (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-6">
              UI/UX Dev Team Lead & CMS Developer
            </span>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8 text-balance">
              Building <span className="italic">seamless</span> digital solutions.
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-xl mb-10 leading-relaxed">
              I'm Waleed Zafar, a passionate UI/UX Dev Team Lead & CMS Developer with 5+ years of experience. I specialize in building responsive, user-friendly web interfaces and seamless CMS solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-ink text-bg rounded-full font-medium hover:bg-accent transition-all flex items-center gap-2 group">
                View Projects
                <ChevronRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </button>
              <div className="flex items-center gap-6 px-4">
                <a href="mailto:waleed.88.tuf@gmail.com" className="text-muted hover:text-ink transition-colors"><Mail size={22} /></a>
                <a href="tel:+923217806113" className="text-muted hover:text-ink transition-colors"><Phone size={22} /></a>
                <span className="text-muted flex items-center gap-1 text-sm font-medium"><MapPin size={18} /> Lahore, PK</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://i.ibb.co/84fBrR6y/991172dc-00e4-4b7a-b6df-73951104cdd5.png" 
              alt="Waleed Zafar" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 hover:scale-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            
            {/* Status Badge */}
            <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-ink">Available for projects</span>
            </div>
          </motion.div>
          
          {/* Floating Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl shadow-xl hidden md:block"
          >
            <div className="text-3xl font-serif font-bold">100+</div>
            <div className="text-xs text-muted uppercase tracking-wider font-bold">Projects Delivered</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl mb-6">Expert Services</h2>
          <p className="text-muted text-lg">Delivering comprehensive digital solutions tailored to unique business challenges.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-2xl hover:bg-accent hover:text-bg transition-all duration-500 group"
            >
              <div className="mb-6 p-3 bg-accent/10 text-accent rounded-xl w-fit group-hover:bg-bg group-hover:text-accent transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-sm opacity-70 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WorkSection = () => {
  return (
    <section id="work" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl mb-6">Recent Projects</h2>
            <p className="text-muted text-lg">A showcase of recent work across various industries, focusing on UI/UX and CMS excellence.</p>
          </div>
          <a href="#" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors">
            View Case Studies <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-bg">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="bg-white p-3 rounded-full shadow-lg block">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-bold text-accent uppercase tracking-widest">{project.category}</div>
                <h3 className="text-2xl">{project.title}</h3>
                <p className="text-muted text-sm line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.deliverables.map(tag => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-1 bg-bg rounded border border-ink/5">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Journey Paragraph */}
        <div className="mb-24 max-w-4xl">
          <h2 className="text-4xl md:text-5xl mb-8">My Journey</h2>
          <p className="text-xl text-ink/80 leading-relaxed font-serif italic">
            "My path in the digital world began with a fascination for how code could transform static designs into living, breathing experiences. Over the last 5+ years, I've transitioned from a curious intern to a Team Lead, navigating through hundreds of unique challenges. Every project has been a lesson in empathy—understanding both the user's needs and the client's vision. Today, I lead with a focus on precision, mentorship, and the relentless pursuit of pixel-perfect excellence."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-3xl md:text-4xl mb-6">Professional Experience</h2>
            <p className="text-muted text-lg">Over the past several years, I've successfully contributed to and led the development of 100+ projects.</p>
            
            <div className="mt-12 p-8 glass rounded-2xl">
              <h4 className="text-xl font-serif mb-4 italic">Education</h4>
              <div className="space-y-4">
                <div>
                  <div className="font-bold">Bachelor Computer Science</div>
                  <div className="text-sm text-muted">University of Faisalabad</div>
                  <div className="text-xs font-mono mt-1">2014 — 2018</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-8 space-y-12">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-8 border-l border-ink/10 group"
              >
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-ink/20 group-hover:bg-accent transition-colors" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-serif">{exp.role}</h3>
                    <div className="text-accent font-medium">{exp.company}</div>
                  </div>
                  <div className="text-sm font-mono text-muted">{exp.period}</div>
                </div>
                <p className="text-ink/80 font-medium mb-4">{exp.description}</p>
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="text-muted leading-relaxed flex gap-3 text-sm">
                      <span className="text-accent mt-1.5">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl mb-6">Technical Skills</h2>
          <p className="text-muted text-lg">A specialized toolkit focused on front-end performance and CMS scalability.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Core Skills */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-accent/10 text-accent rounded-lg"><Code2 size={24} /></div>
              <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Development</h3>
            </div>
            {SKILLS.slice(0, 3).map(skill => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="h-1 bg-bg rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-accent"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Specialized */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-accent/10 text-accent rounded-lg"><Zap size={24} /></div>
              <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Specialized</h3>
            </div>
            {SKILLS.slice(3, 6).map(skill => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="h-1 bg-bg rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-accent"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Other Tools */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-accent/10 text-accent rounded-lg"><Smartphone size={24} /></div>
              <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Additional Expertise</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "Git", "Bootstrap", "jQuery", "Figma", "Website Migration", 
                "Cross-Browser Compatibility", "Basic PHP", "Deployment", "ACF"
              ].map(tool => (
                <span key={tool} className="px-4 py-2 bg-bg rounded-full text-sm font-medium border border-ink/5 hover:border-accent/30 transition-colors cursor-default">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 bg-ink text-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl mb-8 font-serif">Contact <span className="italic text-accent">Us</span></h2>
            <p className="text-bg/60 text-xl mb-12 max-w-md">
              Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and high-impact collaborations.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-bg/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Mail className="text-accent group-hover:text-bg" size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-bg/40 font-bold mb-1">Email Me</div>
                  <a href="mailto:waleed.88.tuf@gmail.com" className="text-xl hover:text-accent transition-colors">waleed.88.tuf@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-bg/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Phone className="text-accent group-hover:text-bg" size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-bg/40 font-bold mb-1">Call Me</div>
                  <a href="tel:+923217806113" className="text-xl hover:text-accent transition-colors">+92 321 7806113</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-bg/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <MapPin className="text-accent group-hover:text-bg" size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-bg/40 font-bold mb-1">Location</div>
                  <div className="text-xl">Lahore, Pakistan</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-3xl"
          >
            <h3 className="text-2xl font-serif mb-8">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-bg/40">Name</label>
                  <input type="text" className="w-full bg-bg/5 border border-bg/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-bg/40">Email</label>
                  <input type="email" className="w-full bg-bg/5 border border-bg/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-bg/40">Subject</label>
                <input type="text" className="w-full bg-bg/5 border border-bg/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-bg/40">Message</label>
                <textarea rows={4} className="w-full bg-bg/5 border border-bg/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button className="w-full py-4 bg-accent text-bg rounded-xl font-bold hover:bg-accent/90 transition-all">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ink text-bg/60 pt-24 pb-12 border-t border-bg/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-6">
            <div className="text-2xl font-serif font-bold text-bg tracking-tight">
              WZ<span className="text-accent">.</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              UI/UX Dev Team Lead & CMS Developer specializing in building high-performance, user-centric digital experiences.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-bg/5 flex items-center justify-center hover:bg-accent hover:text-bg transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-bg/5 flex items-center justify-center hover:bg-accent hover:text-bg transition-all">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-bg/5 flex items-center justify-center hover:bg-accent hover:text-bg transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-bg font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#work" className="hover:text-accent transition-colors">Selected Work</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Expert Services</a></li>
              <li><a href="#experience" className="hover:text-accent transition-colors">Experience</a></li>
              <li><a href="#skills" className="hover:text-accent transition-colors">Technical Skills</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-bg font-bold uppercase tracking-widest text-xs mb-8">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">WordPress Dev</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Shopify Solutions</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Site Migration</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-bg font-bold uppercase tracking-widest text-xs mb-8">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-accent mt-0.5" />
                <span>waleed.88.tuf@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-accent mt-0.5" />
                <span>+92 321 7806113</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-accent mt-0.5" />
                <span>Lahore, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-bg/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold uppercase tracking-widest">
          <div>© 2024 Waleed Zafar. All rights reserved.</div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-bg transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-bg transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-bg transition-colors">Colophon</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CVPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-32 pb-20 bg-white min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-12 flex justify-between items-end border-b-2 border-ink pb-8">
          <div>
            <h1 className="text-5xl font-bold mb-2">Waleed Zafar</h1>
            <p className="text-xl text-accent font-medium">UI/UX Dev Team Lead & CMS Developer</p>
          </div>
          <div className="text-right text-sm space-y-1 text-muted">
            <p>waleed.88.tuf@gmail.com</p>
            <p>+92 321 7806113</p>
            <p>Lahore, Pakistan</p>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-ink/10 pb-2 mb-4">Professional Profile</h2>
          <p className="text-ink/80 leading-relaxed">
            Passionate and detail-oriented UI/UX Dev Team Lead & CMS Developer with a strong 5+ years experience in front-end development and content management systems. Specialized in building responsive, user-friendly web interfaces and seamless CMS solutions. Successfully contributed to and led the development of 100+ projects, continuously refining technical and leadership skills.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-ink/10 pb-2 mb-6">Work Experience</h2>
          <div className="space-y-10">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold">{exp.role}</h3>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm font-mono text-muted">{exp.period}</span>
                </div>
                <ul className="list-disc list-outside ml-4 space-y-2 text-ink/80 text-sm">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-ink/10 pb-2 mb-4">Technical Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
            <div>
              <h4 className="font-bold text-xs uppercase text-muted mb-2">Core Development</h4>
              <ul className="text-sm space-y-1">
                <li>WordPress / CMS</li>
                <li>JavaScript / jQuery</li>
                <li>HTML5 / CSS3</li>
                <li>Bootstrap</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase text-muted mb-2">Design & Animation</h4>
              <ul className="text-sm space-y-1">
                <li>UI/UX Design</li>
                <li>GSAP Animation</li>
                <li>Figma to HTML/CSS</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase text-muted mb-2">Tools & Others</h4>
              <ul className="text-sm space-y-1">
                <li>Git / Version Control</li>
                <li>Shopify (Basics)</li>
                <li>Website Migration</li>
                <li>Basic PHP</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-ink/10 pb-2 mb-4">Education</h2>
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold">Bachelor Computer Science</h3>
                <p className="text-accent font-medium">University of Faisalabad</p>
              </div>
              <span className="text-sm font-mono text-muted">2014 — 2018</span>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

const HomePage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <ServicesSection />
      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </>
  );
};

export default function App() {
  return (
    <div className="selection:bg-accent selection:text-bg">
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cv" element={<CVPage />} />
        </Routes>
      </main>
    </div>
  );
}
