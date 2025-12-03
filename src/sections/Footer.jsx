// sections/Footer.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  MapPin,
  Mail,
  Phone,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle,
  GraduationCap,
  ChevronRight,
  Sparkles
} from 'lucide-react';

const Footer = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'Program Details', href: '#' },
    { label: 'Curriculum', href: '#' },
    { label: 'Admissions', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'Financing', href: '#' }
  ];

  const programLinks = [
    { label: '6-Month Fluency Program', href: '#' },
    { label: 'Business English', href: '#' },
    { label: 'IELTS Preparation', href: '#' },
    { label: 'Conversation Practice', href: '#' },
    { label: 'Corporate Training', href: '#' },
    { label: 'Teacher Certification', href: '#' }
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' }
  ];

  return (
    <footer className="bg-gradient-to-b from-neutral-900 to-neutral-950 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #4f46e5 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Top Section */}
        <div ref={ref} className="pt-16 pb-12">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">LinguaFlow</h2>
                  <p className="text-primary-300 text-sm">Spoken English Academy</p>
                </div>
              </div>
              
              <p className="text-neutral-300 mb-8 leading-relaxed">
                Transforming communication skills through immersive learning experiences. 
                Join 500+ successful learners in their English fluency journey.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    whileHover={{ y: -3, scale: 1.1 }}
                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <ChevronRight className="w-4 h-4 text-primary-400 mr-2" />
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.05 }}
                  >
                    <a
                      href={link.href}
                      className="text-neutral-300 hover:text-white flex items-center group transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary-500 mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Programs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <ChevronRight className="w-4 h-4 text-primary-400 mr-2" />
                Programs
              </h3>
              <ul className="space-y-3">
                {programLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.05 }}
                  >
                    <a
                      href={link.href}
                      className="text-neutral-300 hover:text-white flex items-center group transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary-500 mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <ChevronRight className="w-4 h-4 text-primary-400 mr-2" />
                Contact Us
              </h3>
              
              <div className="space-y-6">
                {/* Address */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.4 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-neutral-300 leading-relaxed">
                      #123, Education Hub, Brigade Road,<br />
                      Bengaluru, Karnataka 560001
                    </p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <a
                      href="mailto:info@linguaflow.co"
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      info@linguaflow.co
                    </a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <a
                      href="tel:+911234567890"
                      className="text-neutral-300 hover:text-white transition-colors"
                    >
                      +91 12345 67890
                    </a>
                  </div>
                </motion.div>

                {/* Chat */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.7 }}
                  className="pt-4 mt-4 border-t border-white/10"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-neutral-400">Chat with us</div>
                      <div className="font-medium">Available 10AM - 7PM IST</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-8 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="text-neutral-400 text-sm mb-4 lg:mb-0"
            >
              © 2025 LinguaFlow Spoken English Academy. All rights reserved.
            </motion.div>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap items-center gap-6"
            >
              <a
                href="#"
                className="text-neutral-400 hover:text-white text-sm transition-colors"
              >
                Terms of Use
              </a>
              <span className="text-neutral-600">•</span>
              <a
                href="#"
                className="text-neutral-400 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <span className="text-neutral-600">•</span>
              <a
                href="#"
                className="text-neutral-400 hover:text-white text-sm transition-colors"
              >
                Refund Policy
              </a>
              <span className="text-neutral-600">•</span>
              <a
                href="#"
                className="text-neutral-400 hover:text-white text-sm transition-colors"
              >
                Cookie Policy
              </a>
            </motion.div>

            {/* Accreditation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="flex items-center space-x-2 mt-4 lg:mt-0"
            >
              <Globe className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-neutral-400">
                Accredited by International Language Association
              </span>
            </motion.div>
          </div>
        </div>

        {/* Floating Back to Top */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1 }}
          whileHover={{ y: -5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-50"
          aria-label="Back to top"
        >
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronRight className="w-5 h-5 text-white rotate-270" />
          </motion.div>
        </motion.button>
      </div>

      {/* Decorative Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500"></div>
    </footer>
  );
};

export default Footer;