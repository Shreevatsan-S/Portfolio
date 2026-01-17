'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink, Code, Database, Wrench, Send, MapPin, Phone, Menu, X, User, Server, FileCode, Lock, BarChart3, ShoppingCart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setMobileMenuOpen(false)
    }
  }

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ]
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code,
      skills: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML/CSS', 'Figma']
    },
    {
      title: 'Backend',
      icon: Server,
      skills: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'Python', 'REST APIs', 'Akka']
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Strapi']
    },
    {
      title: 'DevOps & Tools',
      icon: Wrench,
      skills: ['Docker', 'Kubernetes', 'AWS', 'Git', 'Linux', 'Microservices', 'JWT']
    }
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a
            href="#hero"
            onClick={(e) => handleSmoothScroll(e, '#hero')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-xl font-bold text-white hover:text-gray-300 transition-colors cursor-pointer"
          >
            <div className="p-1.5 bg-white rounded-lg">
              <User className="w-5 h-5 text-black" />
            </div>
            <span className="hidden sm:inline">Shreevatsan Sithu Sudarsan</span>
          </motion.a>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="hidden md:flex gap-8"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="text-gray-300 hover:text-white transition-colors font-medium text-sm cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-t border-gray-800 bg-black"
          >
            <div className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className="block text-gray-300 hover:text-white transition-colors font-medium py-2 cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Add padding to account for fixed nav */}
      <div className="pt-20">
      </div>


      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20" id="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8"
          >
            <img
              src="ShreevatsanPic.jpg"
              alt="Profile"
              className="w-48 h-48 rounded-full mx-auto border-4 border-white object-cover"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl font-bold mb-6 text-white tracking-tight leading-tight"
          >
            Shreevatsan Sithu Sudarsan
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-2 font-medium tracking-wide"
          >
            Computer Science & Engineering Student
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-sm md:text-base text-gray-500 mb-8 tracking-wide"
          >
            Amrita Vishwa Vidyapeetham, Bangalore
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center justify-center gap-3 text-gray-300 mb-10"
          >
            <Mail className="w-5 h-5" />
            <a href="mailto:ssshreevatsan2k@gmail.com" className="hover:text-white transition-colors text-base md:text-lg">
              ssshreevatsan2k@gmail.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Button asChild size="lg" className="bg-white text-black hover:bg-black hover:text-white transition-colors">
              <a href="/resume.pdf" target="_blank">Resume</a>
            </Button>

            <Button asChild size="lg" className="bg-white text-black hover:bg-black hover:text-white transition-colors">
              <a href="https://github.com/Shreevatsan-S" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" /> GitHub
              </a>
            </Button>

            <Button asChild size="lg" className="bg-white text-black hover:bg-black hover:text-white transition-colors">
              <a href="https://www.linkedin.com/in/shreevatsan-sudarsan-6965352b4/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2" /> LinkedIn
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-6 space-y-24 pb-20">

        {/* About Section */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white tracking-tight">
            About Me
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              I am a Computer Science undergraduate at Amrita Vishwa Vidyapeetham who enjoys building and shipping production-ready software and learning how real systems work. My current interests are in scalable web systems, backend engineering, data-driven applications, and application security.

              I recently worked as a Software Engineer Intern at Ather Energy, where I helped deliver a supplier-vendor portal that went live within three weeks. I worked on Next.js development, REST API integration, authentication systems, and production deployments, while following OWASP Top 10 security guidelines and fixing security issues with guidance from backend and cross-functional teams.

              Earlier, I served as a Project Lead Developer at Raja Educational Academy, leading a small team to build a full-stack platform using React.js, Node.js, and MongoDB to support secure, real-time academic operations. I have also published IEEE research papers in distributed systems and databases and hold the AWS Cloud Foundations certification,
            </p>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Skills & Technologies
            </h2>
            <p className="text-gray-500 text-base md:text-lg tracking-wide">A comprehensive overview of my technical expertise</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="bg-zinc-900 border-gray-800 hover:border-gray-600 transition-all duration-300 h-full">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg">
                        <category.icon className="w-5 h-5 text-black" />
                      </div>
                      <h3 className="text-lg font-semibold text-white tracking-wide">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map(skill => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-sm bg-zinc-800 text-gray-200 rounded-full border border-gray-700 hover:border-gray-500 hover:bg-zinc-700 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 justify-center pt-4">
            {['Cryptography', 'System Design', 'Distributed Systems', 'Data Analysis', 'Pandas', 'REST Architecture', 'Web Security', 'Agile Development', 'Swagger', 'Postman'].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-4 py-2 bg-zinc-800 text-gray-200 rounded-full text-sm border border-gray-700 hover:border-gray-500 hover:bg-zinc-700 transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section
          id="projects"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-gray-500 text-base md:text-lg tracking-wide">A showcase of my recent work that demonstrates my skills and passion for development</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Ather Project */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <Card className="bg-zinc-900 border-gray-800 hover:border-gray-600 transition-all duration-300 h-full">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors tracking-tight">
                    Supplier-Vendor Portal
                  </h3>
                  <p className="text-gray-400 text-sm font-medium">Ather Energy Internship</p>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    Full-stack web application shipped in three weeks, featuring secure authentication, REST API
                    integration, and production deployment. Streamlined supplier management operations.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Next.js', 'REST APIs', 'Authentication', 'Strapi'].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-zinc-800 text-gray-300 rounded-full text-sm border border-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* RepliHash */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group"
            >
              <Card className="bg-zinc-900 border-gray-800 hover:border-gray-600 transition-all duration-300 h-full">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors tracking-tight">
                    RepliHash
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    Fault-tolerant distributed key-value store inspired by DynamoDB, using consistent hashing,
                    replication, and quorum-based consistency for high availability.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Java', 'Akka', 'Distributed Systems'].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-zinc-800 text-gray-300 rounded-full text-sm border border-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* SchemaVerse */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group"
            >
              <Card className="bg-zinc-900 border-gray-800 hover:border-gray-600 transition-all duration-300 h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors tracking-tight">
                      SchemaVerse
                    </h3>
                    <a
                      href="https://dbms-inky.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </div>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    Game-based learning platform for MongoDB and NoSQL concepts, featuring an in-browser code editor and
                    real-time query execution with 100+ daily active users.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['MongoDB', 'Express', 'React', 'Node.js'].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-zinc-800 text-gray-300 rounded-full text-sm border border-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Secure File Sharing Platform */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group"
            >
              <Card className="bg-zinc-900 border-gray-800 hover:border-gray-600 transition-all duration-300 h-full">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors tracking-tight">
                    Secure File Sharing Platform
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    End-to-end encrypted file sharing system with advanced security features including AES encryption,
                    secure authentication, and role-based access control.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Node.js', 'Cryptography', 'Security', 'Express'].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-zinc-800 text-gray-300 rounded-full text-sm border border-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Data Analytics Dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="group"
            >
              <Card className="bg-zinc-900 border-gray-800 hover:border-gray-600 transition-all duration-300 h-full">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors tracking-tight">
                    Real-Time Analytics Dashboard
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    Interactive data visualization dashboard with real-time analytics, featuring custom charts,
                    data processing pipelines, and predictive insights using machine learning.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'Pandas', 'Data Analysis', 'Visualization'].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-zinc-800 text-gray-300 rounded-full text-sm border border-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Microservices Architecture */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="group"
            >
              <Card className="bg-zinc-900 border-gray-800 hover:border-gray-600 transition-all duration-300 h-full">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-white group-hover:text-gray-300 transition-colors tracking-tight">
                    Microservices E-Commerce Platform
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    Scalable e-commerce platform built with microservices architecture, featuring containerized services,
                    API gateway, service discovery, and distributed transaction management.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Docker', 'Kubernetes', 'Microservices', 'Spring Boot'].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-zinc-800 text-gray-300 rounded-full text-sm border border-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

          </div>

          <div className="text-center pt-6">
            <Button asChild size="lg" className="bg-white text-black hover:bg-black hover:text-white transition-colors">
              <a href="https://github.com/Shreevatsan-S" target="_blank" rel="noopener noreferrer">
                View More on GitHub <ExternalLink className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Get In Touch
            </h2>
            <p className="text-gray-500 text-base md:text-lg tracking-wide">I'm always open to discussing new opportunities and interesting projects</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-zinc-900 border-gray-800">
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4 tracking-tight">Let's Connect</h3>
                      <p className="text-gray-400 text-base leading-relaxed mb-6">
                        Whether you have a project in mind, want to collaborate, or just want to say hello, I'd love to hear from you. Feel free to reach out through any of the channels below.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <a href="mailto:ssshreevatsan2k@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                        <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-white transition-colors">
                          <Mail className="w-5 h-5 group-hover:text-black" />
                        </div>
                        <span>ssshreevatsan2k@gmail.com</span>
                      </a>

                      <div className="flex items-center gap-3 text-gray-300">
                        <div className="p-2 bg-zinc-800 rounded-lg">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <span>Bangalore, India</span>
                      </div>

                      <a href="tel:+919538154735" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                        <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-white transition-colors">
                          <Phone className="w-5 h-5 group-hover:text-black" />
                        </div>
                        <span>+91 9538154735</span>
                      </a>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <a href="https://github.com/Shreevatsan-S" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-800 rounded-lg hover:bg-white transition-colors group">
                        <Github className="w-5 h-5 text-white group-hover:text-black" />
                      </a>
                      <a href="https://www.linkedin.com/in/shreevatsan-sudarsan-6965352b4/" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-800 rounded-lg hover:bg-white transition-colors group">
                        <Linkedin className="w-5 h-5 text-white group-hover:text-black" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-white mb-4">Quick Message</h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-3 bg-zinc-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors"
                      />
                      <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full px-4 py-3 bg-zinc-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors"
                      />
                      <textarea
                        placeholder="Your Message"
                        rows={4}
                        className="w-full px-4 py-3 bg-zinc-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors resize-none"
                      ></textarea>
                      <Button className="w-full bg-white text-black hover:bg-black hover:text-white transition-colors">
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.section>

      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <h3 className="text-lg font-semibold text-white tracking-tight\">Shreevatsan Sithu Sudarsan</h3>
            <p className="text-gray-500 text-sm\">Computer Science & Engineering Student</p>
            <div className="flex justify-center gap-6">
              <a href="https://github.com/Shreevatsan-S" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/shreevatsan-sudarsan-6965352b4/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:ssshreevatsan2k@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Shreevatsan Sithu Sudarsan · Built with ❤️ using Next.js & Tailwind CSS
            </p>
          </motion.div>
        </div>
      </footer>

    </main>
  )
}
