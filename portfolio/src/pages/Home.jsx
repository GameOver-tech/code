import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Code2, 
  Palette, 
  Zap, 
  Globe, 
  ChevronRight, 
  Mail, 
  ExternalLink,
  Loader2
} from 'lucide-react'
import { supabase, TABLES } from '../lib/supabase'
import toast from 'react-hot-toast'

const heroIcons = [Code2, Palette, Zap, Globe]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Home() {
  const [about, setAbout] = useState({ bio: '', skills: [], image_url: '' })
  const [services, setServices] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [typedText, setTypedText] = useState('')
  const fullText = 'Web Developer | AI Automation Specialist'

  useEffect(() => {
    fetchData()
    typeWriter()
  }, [])

  const typeWriter = () => {
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }

  const fetchData = async () => {
    try {
      const [aboutRes, servicesRes, projectsRes] = await Promise.all([
        supabase.from(TABLES.ABOUT).select('*').limit(1).single(),
        supabase.from(TABLES.SERVICES).select('*'),
        supabase.from(TABLES.PROJECTS).select('*').order('created_at', { ascending: false })
      ])

      if (aboutRes.data) setAbout(aboutRes.data)
      if (servicesRes.data) setServices(servicesRes.data)
      if (projectsRes.data) setProjects(projectsRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const { error } = await supabase.from(TABLES.MESSAGES).insert([contactForm])
      if (error) throw error
      toast.success('Message sent successfully!')
      setContactForm({ name: '', email: '', message: '' })
    } catch (error) {
      toast.error('Failed to send message')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-orange-500" size={48} />
      </div>
    )
  }

  return (
    <div className="bg-[#0a0a0a]">
      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg animate-gradient" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-4"
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4 mb-4">
            {heroIcons.map((Icon, idx) => (
              <motion.div
                key={idx}
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: idx * 0.2
                }}
                className="text-orange-500/30"
              >
                <Icon size={24} />
              </motion.div>
            ))}
          </motion.div>
          
          <motion.h1 
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            <span className="gradient-text">Ali Hassan</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-400 mb-8 h-8"
          >
            {typedText}
            <span className="animate-pulse text-orange-500">|</span>
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#projects"
              className="px-8 py-3 bg-orange-500 text-black font-semibold rounded-lg glow-orange hover:bg-orange-600 transition-all hover:scale-105"
            >
              View Projects
            </a>
            <a 
              href="#contact"
              className="px-8 py-3 border border-orange-500 text-orange-500 font-semibold rounded-lg hover:bg-orange-500/10 transition-all hover:scale-105"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-gray-500"
          >
            <ChevronRight className="rotate-90" size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">About Me</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Passionate developer crafting digital experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="w-full aspect-square max-w-md mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent rounded-2xl" />
                {about.image_url ? (
                  <img 
                    src={about.image_url} 
                    alt="Ali Hassan" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full h-full bg-[#18181b] rounded-2xl flex items-center justify-center">
                    <Code2 size={120} className="text-gray-700" />
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {about.bio || "A passionate web developer with expertise in building modern, responsive, and user-friendly websites. I specialize in creating seamless digital experiences that help businesses grow and succeed in the online world."}
              </p>

              <div className="flex flex-wrap gap-3">
                {(about.skills?.length > 0 ? about.skills : [
                  'React', 'JavaScript', 'TypeScript', 'Node.js', 
                  'Python', 'AI/ML', 'Tailwind CSS', 'PostgreSQL'
                ]).map((skill, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="px-4 py-2 bg-[#18181b] border border-[#27272a] rounded-full text-sm hover:border-orange-500/50 hover:text-orange-500 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 px-4 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Services</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              What I can do for you
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {(services.length > 0 ? services : [
              { id: 1, title: 'Web Development', description: 'Custom websites built with modern technologies for optimal performance and user experience.', icon: 'Code2' },
              { id: 2, title: 'AI Automation', description: 'Leverage the power of artificial intelligence to automate processes and enhance productivity.', icon: 'Zap' },
              { id: 3, title: 'UI/UX Design', description: 'Beautiful, intuitive designs that engage users and improve conversion rates.', icon: 'Palette' }
            ]).map((service, idx) => (
              <motion.div
                key={service.id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-2xl hover:glow-orange transition-all"
              >
                <div className="w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center mb-6">
                  <Code2 className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Some of my recent work
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.length > 0 ? projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass rounded-2xl overflow-hidden hover:glow-orange transition-all group"
              >
                <div className="aspect-video bg-[#18181b]">
                  {project.image_url ? (
                    <img 
                      src={project.image_url} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Code2 size={48} className="text-gray-700" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(project.tech_stack || '').split(',').map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-[#27272a] rounded text-xs text-gray-400">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                  {project.live_url && (
                    <a 
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full text-center py-12 text-gray-500">
                No projects yet. Add some from the admin panel!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-4 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Get In Touch</span>
            </h2>
            <p className="text-gray-400">
              Have a project in mind? Let's talk!
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleContactSubmit}
            className="glass p-8 md:p-12 rounded-2xl"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full px-8 py-4 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Sending...
                </>
              ) : (
                <>
                  <Mail size={20} />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  )
}