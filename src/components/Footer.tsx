import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' }
  ];

  const contactInfo = [
    { icon: Mail, text: 'contact@technolabs.edu', href: 'mailto:contact@technolabs.edu' },
    { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, text: 'Tech Building, Room 105, University Campus', href: '#' }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative bg-gradient-to-br from-black via-gray-900 to-slate-900 py-16"
    >
      {/* Background effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Logo and description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="mb-6">
              <h3 className="text-3xl font-tech font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2 tracking-wider">
                TECHNO LABS
              </h3>
              <p className="text-gray-400 font-body leading-relaxed tracking-wide">
                Empowering the next generation of technologists through innovation, 
                collaboration, and cutting-edge learning experiences.
              </p>
            </div>

            {/* Social links */}
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-white/5 backdrop-blur-lg rounded-lg border border-white/10 hover:bg-white/10 hover:border-purple-400/50 transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon size={20} className="text-gray-400 group-hover:text-purple-400 transition-colors duration-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-tech font-semibold text-white mb-6 tracking-wide">Get in Touch</h4>
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, text, href }) => (
                <motion.a
                  key={text}
                  href={href}
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-400 hover:text-white transition-colors duration-300 group"
                >
                  <div className="p-2 bg-white/5 rounded-lg mr-3 group-hover:bg-blue-500/20 transition-colors duration-300">
                    <Icon size={16} className="text-blue-400" />
                  </div>
                  <span className="text-sm font-body tracking-wide">{text}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-tech font-semibold text-white mb-6 tracking-wide">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                'About Us',
                'Join Us',
                'Events',
                'Projects',
                'Resources',
                'Contact',
                'Privacy Policy',
                'Terms of Service'
              ].map((link) => (
                <motion.a
                  key={link}
                  href="#"
                  whileHover={{ x: 5, color: '#60a5fa' }}
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm py-1 font-body tracking-wide"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8"></div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-center md:text-left"
        >
          <p className="text-gray-500 text-sm font-body mb-4 md:mb-0 tracking-wide">
            © 2025 Techno Labs. All rights reserved. Built with ❤️ by our amazing team.
          </p>
          <div className="flex items-center text-sm text-gray-500 font-body tracking-wide">
            <span>Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="mx-1 text-red-500"
            >
              ❤️
            </motion.span>
            <span>and lots of coffee ☕</span>
          </div>
        </motion.div>
      </div>

      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </motion.footer>
  );
};