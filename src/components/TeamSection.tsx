import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const teamMembers = [
  {
    name: "Alex Chen",
    role: "President & Full-Stack Developer",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "Leading innovation in web development and AI integration.",
    skills: ["React", "Node.js", "Python", "Machine Learning"],
    social: { github: "#", linkedin: "#", email: "alex@technolabs.com" }
  },
  {
    name: "Sarah Kim",
    role: "Vice President & UI/UX Designer",
    image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "Crafting beautiful and intuitive user experiences.",
    skills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"],
    social: { github: "#", linkedin: "#", email: "sarah@technolabs.com" }
  },
  {
    name: "Marcus Johnson",
    role: "Technical Lead & DevOps Engineer",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "Building scalable infrastructure and deployment pipelines.",
    skills: ["Docker", "AWS", "Kubernetes", "CI/CD"],
    social: { github: "#", linkedin: "#", email: "marcus@technolabs.com" }
  },
  {
    name: "Emily Rodriguez",
    role: "Events Coordinator & Frontend Developer",
    image: "https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "Organizing amazing tech events and building interactive web experiences.",
    skills: ["Vue.js", "TypeScript", "Event Planning", "Community Building"],
    social: { github: "#", linkedin: "#", email: "emily@technolabs.com" }
  },
  {
    name: "David Park",
    role: "Data Science Lead",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "Extracting insights from data and building predictive models.",
    skills: ["Python", "TensorFlow", "R", "Data Visualization"],
    social: { github: "#", linkedin: "#", email: "david@technolabs.com" }
  },
  {
    name: "Lisa Wang",
    role: "Mobile Development Lead",
    image: "https://images.pexels.com/photos/3307758/pexels-photo-3307758.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "Creating cutting-edge mobile applications for iOS and Android.",
    skills: ["React Native", "Swift", "Kotlin", "Flutter"],
    social: { github: "#", linkedin: "#", email: "lisa@technolabs.com" }
  }
];

export const TeamSection: React.FC = () => {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-tech font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-6 tracking-wider">
            Meet Our Team
          </h2>
          <p className="text-gray-300 text-xl font-body font-medium max-w-3xl mx-auto tracking-wide">
            Passionate innovators, creative thinkers, and dedicated builders working together 
            to push the boundaries of technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -10, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 h-full transform-gpu hover:bg-white/10 transition-all duration-300">
                {/* Profile Image */}
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Member Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-tech font-bold text-white mb-1 tracking-wide">{member.name}</h3>
                    <p className="text-blue-400 font-body font-semibold tracking-wide">{member.role}</p>
                  </div>

                  <p className="text-gray-300 text-sm font-body leading-relaxed tracking-wide">{member.bio}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="flex space-x-4 pt-4">
                    <motion.a
                      href={member.social.github}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                    >
                      <Github size={18} className="text-gray-300" />
                    </motion.a>
                    <motion.a
                      href={member.social.linkedin}
                      whileHover={{ scale: 1.2, rotate: -5 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors duration-200"
                    >
                      <Linkedin size={18} className="text-gray-300" />
                    </motion.a>
                    <motion.a
                      href={`mailto:${member.social.email}`}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-gray-800 rounded-lg hover:bg-purple-600 transition-colors duration-200"
                    >
                      <Mail size={18} className="text-gray-300" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};