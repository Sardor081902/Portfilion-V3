import { useState, useEffect } from 'react';
import {
  Code2,
  Palette,
  Smartphone,
  Globe,
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Layers,
  Zap,
  Monitor,
  Figma,
  ArrowUpRight,
} from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const skills = [
    { name: 'React', icon: Code2, level: 90, color: 'from-cyan-400 to-blue-500' },
    { name: 'TypeScript', icon: Code2, level: 85, color: 'from-blue-400 to-indigo-500' },
    { name: 'Tailwind CSS', icon: Palette, level: 95, color: 'from-teal-400 to-cyan-500' },
    { name: 'JavaScript', icon: Code2, level: 90, color: 'from-yellow-400 to-orange-500' },
    { name: 'Responsive Design', icon: Smartphone, level: 92, color: 'from-pink-400 to-rose-500' },
    { name: 'Vite', icon: Zap, level: 80, color: 'from-purple-400 to-violet-500' },
    { name: 'REST APIs', icon: Globe, level: 82, color: 'from-green-400 to-emerald-500' },
    { name: 'Figma', icon: Figma, level: 75, color: 'from-rose-400 to-pink-500' },
  ];

  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A modern admin dashboard with real-time analytics, inventory management, and order tracking. Built with React and Tailwind CSS.',
      tags: ['React', 'Tailwind CSS', 'Chart.js', 'REST API'],
      image: 'https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: '#',
    },
    {
      title: 'Travel Booking Platform',
      description: 'Full-featured travel booking application with search, filtering, interactive maps, and seamless payment integration.',
      tags: ['React', 'TypeScript', 'Supabase', 'MapBox'],
      image: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: '#',
    },
    {
      title: 'Social Media App',
      description: 'A responsive social platform with real-time messaging, story feeds, and user profiles. Focused on smooth UX and fast load times.',
      tags: ['React', 'Supabase', 'Tailwind CSS', 'Real-time'],
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: '#',
    },
    {
      title: 'Portfolio Generator',
      description: 'A drag-and-drop portfolio builder that lets creatives build stunning personal sites without writing code.',
      tags: ['React', 'DnD Kit', 'Vite', 'Tailwind CSS'],
      image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* ── Header ── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-gray-950/80 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-xl font-bold tracking-tight">
            <span className="text-cyan-400">S</span>ardor
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                  activeSection === link.id
                    ? 'text-cyan-400 bg-cyan-400/10'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-1 px-6 pb-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-cyan-400 bg-cyan-400/10'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        {/* Gradient background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute top-1/2 right-0 h-[400px] w-[400px] rounded-full bg-teal-500/8 blur-[100px]" />
          <div className="absolute -bottom-20 left-1/3 h-[300px] w-[300px] rounded-full bg-blue-500/6 blur-[80px]" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 lg:flex-row lg:items-center lg:gap-20">
          {/* Avatar + name */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative h-56 w-56 sm:h-64 sm:w-64 lg:h-80 lg:w-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 p-[3px]">
                <div className="h-full w-full rounded-full bg-gray-950 overflow-hidden">
                  <img
                    src="src/assets/ChatGPT Image 22 мая 2026 г., 11_46_22.jpg"
                    alt="Sardor Erkinov"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-cyan-400 border-4 border-gray-950 animate-pulse" />
            </div>
            <div className="text-center">
              <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Sardor <span className="text-cyan-400">Erkinov</span>
              </h1>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.3em] text-white/40">
                Web Developer
              </p>
            </div>
          </div>

          {/* Hero text */}
          <div className="flex flex-col items-center lg:items-start gap-6 text-center lg:text-left">
            <h2 className="text-lg sm:text-xl font-light text-white/70 leading-relaxed max-w-lg">
              I'm a web developer specializing in{' '}
              <span className="text-cyan-400 font-medium">UI/UX design</span> —
              crafting modern, fast, and visually engaging digital experiences.
            </h2>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-gray-950 transition-all duration-300 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/25"
              >
                <Mail size={16} />
                Get in Touch
              </a>
              <a
                href="#"
                className="group flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-white/30 hover:text-white hover:bg-white/5"
              >
                <Download size={16} />
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/30 hover:text-white/60 transition-colors"
        >
          <ChevronDown size={28} />
        </a>
      </section>

      {/* ── About ── */}
      <section id="about" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading label="About" title="Get to Know Me" />

          <div className="mt-14 grid gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Bio */}
            <div className="lg:col-span-3 space-y-5">
              <p className="text-base sm:text-lg leading-relaxed text-white/70">
                I'm a frontend developer focused on creating modern, user-friendly,
                and visually engaging web applications. I enjoy working with React
                and modern web technologies to build fast, responsive, and scalable
                interfaces.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-white/70">
                Beyond coding, I'm constantly learning new tools, improving my
                problem-solving skills, and exploring ways to create better user
                experiences. Every project is an opportunity to push boundaries and
                deliver something meaningful.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'UI/UX'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-1.5 text-xs font-medium text-cyan-400"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {[
                { value: '15+', label: 'Projects Built' },
                { value: '2+', label: 'Years Experience' },
                { value: '10+', label: 'Happy Clients' },
                { value: '99%', label: 'Client Satisfaction' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 text-center backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/20 hover:bg-cyan-400/5"
                >
                  <p className="text-2xl font-bold text-cyan-400 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-white/40">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="relative py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-1/4 h-[400px] w-[400px] rounded-full bg-teal-500/5 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading label="Skills" title="What I Work With" />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.04] hover:-translate-y-1"
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${skill.color} opacity-80 group-hover:opacity-100 transition-opacity`}
                >
                  <skill.icon size={22} className="text-white" />
                </div>
                <h4 className="text-sm font-semibold">{skill.name}</h4>

                {/* Progress bar */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-700`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-white/30">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading label="Projects" title="Recent Work" />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-cyan-400/20 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden sm:h-56">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-cyan-400/10 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-gray-950">
                      View Project <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="relative py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <SectionHeading label="Contact" title="Let's Work Together" />

          <p className="mt-6 text-base text-white/50 sm:text-lg">
            Have a project in mind or just want to chat? I'd love to hear from you.
            Drop me a message and I'll get back to you as soon as possible.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:sardor@example.com"
              className="group flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-gray-950 transition-all duration-300 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/25"
            >
              <Mail size={16} />
              Send Email
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-white/30 hover:text-white hover:bg-white/5"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-white/30 hover:text-white hover:bg-white/5"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>

          {/* Simple contact form */}
          <form
            className="mt-14 space-y-4 text-left"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/20"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/20"
              />
            </div>
            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/20 resize-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-400 py-3.5 text-sm font-semibold text-gray-950 transition-all duration-300 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/25"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 sm:flex-row sm:justify-between">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Sardor Erkinov. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white/30 hover:text-cyan-400 transition-colors">
              <Github size={18} />
            </a>
            <a href="#" className="text-white/30 hover:text-cyan-400 transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="mailto:sardor@example.com" className="text-white/30 hover:text-cyan-400 transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
        {label}
      </span>
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-cyan-400" />
    </div>
  );
}

export default App;
