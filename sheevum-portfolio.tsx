import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Linkedin, Mail, MessageCircle, Rocket, Briefcase, 
  TrendingUp, Users, Award, BookOpen, Target, 
  Lightbulb, Heart, ChevronDown, Menu, X, 
  Globe, Code, Brain, Zap, Star, ArrowRight,
  Building2, Sparkles, CircuitBoard, Github, 
  Facebook, Twitter, FileText, Music, ExternalLink,
  Shield, ShoppingCart, Mic, Store
} from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  // Navigation items
  const navItems = ['About', 'Startups', 'Vision', 'Impact', 'Projects', 'Media', 'Connect'];

  // Startup data
  const startups = [
    {
      name: 'Amulyam',
      tagline: 'Empowering FMCG Retailers',
      description: 'Revolutionary platform supporting 500,000+ retailers across India',
      icon: <Building2 className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Mosh Inc.',
      tagline: 'AI-Powered Business Intelligence',
      description: 'Cutting-edge AI solutions for SME optimization',
      icon: <Brain className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Sudarshan AI Labs',
      tagline: 'Building India\'s AI Future',
      description: 'Open-source LLM development for democratized AI access',
      icon: <CircuitBoard className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'City Fresh Stores',
      tagline: 'E-commerce Innovation',
      description: 'Fresh goods delivery with robust local supply chain',
      icon: <Globe className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500'
    }
  ];

  // Impact stats
  const impactStats = [
    { number: '10+', label: 'No-Code AI Tools Built', icon: <Code />, subtitle: 'Kisaan GPT, Kirana Kranti AI, Nirbhaya GPT' },
    { number: '4', label: 'Startups Founded', icon: <Rocket /> },
    { number: '8+', label: 'Years Experience', icon: <Award /> },
    { number: '20%', label: 'Cost Reduction Goal', icon: <TrendingUp /> }
  ];

  // Skills data
  const skills = [
    { name: 'Generative AI', level: 95, color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
    { name: 'Brand Strategy', level: 90, color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
    { name: 'Business Development', level: 92, color: 'bg-gradient-to-r from-green-500 to-emerald-500' },
    { name: 'Data Science', level: 85, color: 'bg-gradient-to-r from-orange-500 to-red-500' },
    { name: 'Sales Leadership', level: 88, color: 'bg-gradient-to-r from-yellow-500 to-amber-500' }
  ];

  // Vision points
  const visionPoints = [
    {
      title: 'Swadeshi Apnao',
      description: 'Promoting Made in India brands',
      icon: <Star className="w-6 h-6" />
    },
    {
      title: 'Empowering 500K+ SMEs',
      description: 'Growing small & medium enterprises',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: 'Tech Transformation',
      description: 'Upgrading India with AI & technology',
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: 'Akhand Bharat',
      description: 'Building a united, progressive nation',
      icon: <Heart className="w-6 h-6" />
    }
  ];

  const scrollToSection = (section) => {
    const element = document.getElementById(section.toLowerCase());
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}>
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-50 ${darkMode ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-md border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="font-bold text-xl bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"
            >
              Sheevum Goel
            </motion.div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  whileHover={{ scale: 1.1, color: '#a855f7' }}
                  onClick={() => scrollToSection(item)}
                  className="hover:text-purple-500 transition-colors"
                >
                  {item}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}
              >
                {darkMode ? '🌙' : '☀️'}
              </motion.button>
              
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2"
              >
                {menuOpen ? <X /> : <Menu />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
            >
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  whileHover={{ x: 10 }}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-3 hover:bg-purple-500/10"
                >
                  {item}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full"
              style={{
                width: Math.random() * 300 + 50,
                height: Math.random() * 300 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            />
          ))}
        </div>

        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 max-w-7xl mx-auto px-4 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 p-1">
              <div className={`w-full h-full rounded-full ${darkMode ? 'bg-gray-900' : 'bg-white'} flex items-center justify-center text-6xl`}>
                👨‍💼
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Brand'e'preneur
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-xl md:text-3xl mb-4 font-light"
          >
            Building the Digital Future for 50M+ Indians
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-lg md:text-xl mb-12 text-gray-400 max-w-3xl mx-auto"
          >
            Entrepreneur • AI Innovator • FMCG Leader • Visionary
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://simple.bio/sheevumgoel"
              target="_blank"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white shadow-lg shadow-purple-500/50 flex items-center gap-2"
            >
              Explore My Journey <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/+919336299912"
              target="_blank"
              className={`px-8 py-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-full font-semibold border-2 border-purple-500 flex items-center gap-2`}
            >
              <MessageCircle className="w-5 h-5" /> Connect
            </motion.a>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-16"
          >
            <ChevronDown className="w-8 h-8 mx-auto text-purple-500" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <p className="text-lg mb-6 leading-relaxed">
                  Innovative <span className="text-purple-500 font-semibold">Brand'e'preneur</span> and serial entrepreneur with 8+ years of expertise in FMCG industry transformation, specializing in leveraging Generative AI for business optimization.
                </p>
                <p className="text-lg mb-6 leading-relaxed">
                  Founded multiple ventures driving technological innovation while empowering <span className="text-pink-500 font-semibold">500,000+ FMCG retailers</span> across India. Proven track record in strategic business development, brand building, and creating data-driven solutions for sustainable growth.
                </p>
                <p className="text-lg leading-relaxed">
                  Dedicated to the vision of <span className="text-blue-500 font-semibold">Akhand Bharat</span> - building a stronger, united nation through technological innovation and entrepreneurial empowerment.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-gray-400">{skill.level}%</span>
                    </div>
                    <motion.div
                      className={`h-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                        viewport={{ once: true }}
                        className={`h-full ${skill.color} rounded-full`}
                      />
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Startups Section */}
      <section id="startups" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Startup Journey
            </span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {startups.map((startup, index) => (
              <motion.div
                key={startup.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, boxShadow: '0px 20px 40px rgba(168, 85, 247, 0.3)' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 relative overflow-hidden group cursor-pointer`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${startup.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${startup.color} flex items-center justify-center mb-6 text-white`}>
                  {startup.icon}
                </div>

                <h3 className="text-2xl font-bold mb-2">{startup.name}</h3>
                <p className="text-purple-500 font-semibold mb-4">{startup.tagline}</p>
                <p className="text-gray-400 mb-6">{startup.description}</p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-purple-500 font-semibold"
                >
                  See Growth Story <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
              Visionary Mission
            </span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visionPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10, boxShadow: '0px 20px 40px rgba(34, 197, 94, 0.3)' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className={`${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl p-6 text-center`}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white"
                >
                  {point.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                <p className="text-gray-400">{point.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className={`${darkMode ? 'bg-gradient-to-r from-purple-900/50 to-pink-900/50' : 'bg-gradient-to-r from-purple-100 to-pink-100'} rounded-2xl p-8 md:p-12`}>
              <Sparkles className="w-12 h-12 mx-auto mb-6 text-purple-500" />
              <h3 className="text-3xl font-bold mb-4">Building Akhand Bharat</h3>
              <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
                My unwavering focus is on empowering small and medium enterprise owners in India's FMCG industry, creating ripples of positive change in every corner of our nation.
              </p>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white shadow-lg shadow-purple-500/50"
              >
                Join the Movement
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Impact Dashboard
            </span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 text-center relative overflow-hidden group`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="text-orange-500 mb-4 flex justify-center"
                >
                  {React.cloneElement(stat.icon, { className: 'w-12 h-12' })}
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-4xl font-bold mb-2 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent"
                >
                  {stat.number}
                </motion.div>
                <p className="text-gray-400 font-semibold">{stat.label}</p>
                {stat.subtitle && (
                  <p className="text-xs text-gray-500 mt-2">{stat.subtitle}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section id="media" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            <span className="bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">
              Thought Leadership
            </span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'AI Uni-commerce Marketplace', 
                category: 'Innovation', 
                icon: <ShoppingCart />,
                description: 'Revolutionary AI-powered commerce platform'
              },
              { 
                title: 'Women Security AI Tool', 
                category: 'Social Impact', 
                icon: <Shield />,
                description: 'Nirbhaya GPT - AI for women safety'
              },
              { 
                title: 'Hindi Voice AI Agents', 
                category: 'Technology', 
                icon: <Mic />,
                description: 'Voice-based AI for vernacular users'
              },
              { 
                title: 'AI Agents Marketplace', 
                category: 'Platform', 
                icon: <Store />,
                description: 'Marketplace for custom AI solutions'
              },
              { 
                title: 'Kisaan GPT', 
                category: 'Agriculture', 
                icon: <Lightbulb />,
                description: 'AI assistant for farmers'
              },
              { 
                title: 'Kirana Kranti AI', 
                category: 'Retail', 
                icon: <Target />,
                description: 'Revolutionizing kiranas with AI'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10, boxShadow: '0px 20px 40px rgba(234, 179, 8, 0.3)' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className={`${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl p-8 cursor-pointer group`}
              >
                <div className="w-12 h-12 mb-4 text-yellow-500">
                  {React.cloneElement(item.icon, { className: 'w-12 h-12' })}
                </div>
                <span className="text-yellow-500 text-sm font-semibold">{item.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{item.description}</p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-yellow-500 font-semibold"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects/Templates Section */}
      <section id="projects" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-center"
          >
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              My Work & Templates
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center text-gray-400 mb-12 text-lg"
          >
            Live projects showcasing AI innovation, design excellence, and social impact
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                name: 'Nirbhaya GPT', 
                url: 'https://naari-shakti-ai.netlify.app',
                description: 'Women safety AI assistant',
                color: 'from-pink-500 to-rose-500',
                icon: <Shield />
              },
              { 
                name: 'Suraksha Ring', 
                url: 'https://nirbhaya-gpt.netlify.app',
                description: 'Emergency response system',
                color: 'from-red-500 to-orange-500',
                icon: <Shield />
              },
              { 
                name: 'Vyapar AI Landing', 
                url: 'https://vyapar-ai.pages.dev',
                description: 'Animated business landing page',
                color: 'from-blue-500 to-cyan-500',
                icon: <Rocket />
              },
              { 
                name: 'Expense Manager', 
                url: 'https://sudarshan-ai-labs.my.canva.site/sheevum-expense-calculator',
                description: 'Smart expense tracking tool',
                color: 'from-green-500 to-emerald-500',
                icon: <TrendingUp />
              },
              { 
                name: 'Growth Portal PPT', 
                url: 'https://digital-growth-portal-ppt.netlify.app/',
                description: 'Digital growth presentation',
                color: 'from-purple-500 to-indigo-500',
                icon: <Target />
              },
              { 
                name: 'PRISM Platform', 
                url: 'https://sudarshan-ai-labs.my.canva.site/prism-a-vibrant-communication-platform-for-india',
                description: 'Communication platform for India',
                color: 'from-yellow-500 to-amber-500',
                icon: <MessageCircle />
              },
              { 
                name: 'Pricing Catalog', 
                url: 'https://sudarshan-ai-labs.my.canva.site/interactive-pricing-catalog-for-sudarshan-ai-labs',
                description: 'Interactive pricing showcase',
                color: 'from-teal-500 to-cyan-500',
                icon: <BookOpen />
              },
              { 
                name: 'Sudarshan Neon', 
                url: 'https://lucknow-best-digital-marketing-growth.netlify.app',
                description: 'Digital marketing landing page',
                color: 'from-violet-500 to-purple-500',
                icon: <Sparkles />
              }
            ].map((project, index) => (
              <motion.a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, y: -10, boxShadow: '0px 20px 40px rgba(59, 130, 246, 0.3)' }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                viewport={{ once: true }}
                className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 cursor-pointer group relative overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white mb-4`}>
                    {React.cloneElement(project.icon, { className: 'w-7 h-7' })}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  
                  <div className="flex items-center gap-2 text-blue-500 font-semibold">
                    <span>View Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Connect Section - Social Media Links */}
      <section id="connect" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-center"
          >
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center text-gray-400 mb-12 text-lg"
          >
            Find me across the digital landscape
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {[
              { 
                name: 'All Links', 
                url: 'https://simple.bio/sheevumgoel',
                icon: <Globe />,
                color: 'from-purple-500 to-pink-500',
                hoverColor: 'hover:shadow-purple-500/50'
              },
              { 
                name: 'LinkedIn', 
                url: 'https://www.linkedin.com/in/sheevumgoel/',
                icon: <Linkedin />,
                color: 'from-blue-600 to-blue-400',
                hoverColor: 'hover:shadow-blue-500/50'
              },
              { 
                name: 'GitHub', 
                url: 'https://github.com/sheevu',
                icon: <Github />,
                color: 'from-gray-700 to-gray-500',
                hoverColor: 'hover:shadow-gray-500/50'
              },
              { 
                name: 'Medium', 
                url: 'https://medium.com/@sheevumgoel',
                icon: <BookOpen />,
                color: 'from-green-600 to-green-400',
                hoverColor: 'hover:shadow-green-500/50'
              },
              { 
                name: 'X (Twitter)', 
                url: 'https://x.com/sheevum',
                icon: <Twitter />,
                color: 'from-sky-500 to-blue-500',
                hoverColor: 'hover:shadow-sky-500/50'
              },
              { 
                name: 'Facebook', 
                url: 'https://www.facebook.com/sheevum.gillu1',
                icon: <Facebook />,
                color: 'from-blue-700 to-blue-500',
                hoverColor: 'hover:shadow-blue-600/50'
              },
              { 
                name: 'SoundCloud', 
                url: 'https://soundcloud.com/sheevum-goel',
                icon: <Music />,
                color: 'from-orange-500 to-orange-400',
                hoverColor: 'hover:shadow-orange-500/50'
              },
              { 
                name: 'Blog', 
                url: 'https://sheevum.blogspot.com/',
                icon: <BookOpen />,
                color: 'from-amber-500 to-yellow-500',
                hoverColor: 'hover:shadow-amber-500/50'
              },
              { 
                name: 'Website', 
                url: 'https://www.sudarshan-ai-labs.com/',
                icon: <Globe />,
                color: 'from-teal-500 to-cyan-500',
                hoverColor: 'hover:shadow-teal-500/50'
              },
              { 
                name: 'Resume', 
                url: 'https://drive.google.com/file/d/1v17h2ts8DAWKfDyZEdUGZSayFp_Ujp5F/view',
                icon: <FileText />,
                color: 'from-red-500 to-pink-500',
                hoverColor: 'hover:shadow-red-500/50'
              }
            ].map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                viewport={{ once: true }}
                className={`${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer group ${social.hoverColor} hover:shadow-2xl transition-all`}
              >
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${social.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                  {React.cloneElement(social.icon, { className: 'w-7 h-7' })}
                </div>
                <span className="font-semibold text-sm text-center">{social.name}</span>
              </motion.a>
            ))}
          </div>

          {/* Primary Contact CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-6 justify-center mt-16"
          >
            <motion.a
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/+919336299912"
              target="_blank"
              className="px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full font-semibold text-white shadow-lg shadow-green-500/50 flex items-center gap-3 text-lg"
            >
              <MessageCircle className="w-6 h-6" /> WhatsApp Me
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:sheevum.goel@gmail.com"
              className="px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-semibold text-white shadow-lg shadow-blue-500/50 flex items-center gap-3 text-lg"
            >
              <Mail className="w-6 h-6" /> Email Me
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                Start a Conversation
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Have a project idea or want to collaborate? Drop me a message!
            </p>


            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 md:p-12 shadow-2xl`}
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className={`w-full px-6 py-4 rounded-xl ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-300'} border-2 focus:border-purple-500 focus:outline-none transition-colors`}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className={`w-full px-6 py-4 rounded-xl ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-300'} border-2 focus:border-purple-500 focus:outline-none transition-colors`}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    rows="5"
                    placeholder="Tell me about your project or idea..."
                    className={`w-full px-6 py-4 rounded-xl ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-300'} border-2 focus:border-purple-500 focus:outline-none transition-colors resize-none`}
                  ></textarea>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => alert('Thank you! This is a demo - please use the contact links above to reach out.')}
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-xl font-semibold text-white shadow-lg shadow-purple-500/50 flex items-center justify-center gap-2"
                >
                  Send Message <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 ${darkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-white border-t border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                Sheevum Goel
              </h3>
              <p className="text-gray-400">
                Building the digital future for India, one entrepreneur at a time.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block text-gray-400 hover:text-purple-500 transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://simple.bio/sheevumgoel"
                  target="_blank"
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white"
                >
                  <Linkedin className="w-6 h-6" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://wa.me/+919336299912"
                  target="_blank"
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white"
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="mailto:sheevum.goel@gmail.com"
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white"
                >
                  <Mail className="w-6 h-6" />
                </motion.a>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-gray-700">
            <p className="text-gray-400">
              © 2025 Sheevum Goel. Built with passion for <span className="text-purple-500">Akhand Bharat</span> 🇮🇳
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: scrollYProgress.get() > 0.2 ? 1 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-purple-500/50 z-40"
      >
        <ChevronDown className="w-6 h-6 rotate-180" />
      </motion.button>
    </div>
  );
};

export default Portfolio;