import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ExternalLink } from 'lucide-react';

const upcomingEvents = [
  {
    id: 1,
    title: "Web3 & Blockchain Workshop",
    date: "March 15, 2025",
    time: "2:00 PM - 6:00 PM",
    location: "Tech Lab Room 204",
    attendees: 45,
    maxAttendees: 60,
    description: "Dive deep into blockchain technology, smart contracts, and decentralized applications. Build your first DApp!",
    tags: ["Blockchain", "Web3", "Smart Contracts", "Ethereum"],
    image: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: true
  },
  {
    id: 2,
    title: "AI/ML Competition",
    date: "March 22, 2025",
    time: "9:00 AM - 8:00 PM",
    location: "Main Auditorium",
    attendees: 78,
    maxAttendees: 100,
    description: "24-hour AI/ML hackathon with industry mentors. Solve real-world problems with machine learning!",
    tags: ["AI", "Machine Learning", "Competition", "Hackathon"],
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: true
  },
  {
    id: 3,
    title: "Open Source Contribution Day",
    date: "March 29, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Computer Lab B",
    attendees: 32,
    maxAttendees: 40,
    description: "Contribute to popular open-source projects and learn collaborative development practices.",
    tags: ["Open Source", "Git", "Collaboration", "Community"],
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false
  },
  {
    id: 4,
    title: "Career Panel: Tech Industry Insights",
    date: "April 5, 2025",
    time: "3:00 PM - 5:00 PM",
    location: "Virtual + Main Hall",
    attendees: 95,
    maxAttendees: 120,
    description: "Industry leaders share insights on career paths, skills, and trends in technology.",
    tags: ["Career", "Industry", "Networking", "Professional Development"],
    image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false
  },
  {
    id: 5,
    title: "Mobile App Development Bootcamp",
    date: "April 12, 2025",
    time: "1:00 PM - 7:00 PM",
    location: "Tech Lab Room 301",
    attendees: 28,
    maxAttendees: 35,
    description: "Learn React Native and Flutter to build cross-platform mobile applications from scratch.",
    tags: ["Mobile Development", "React Native", "Flutter", "Cross-platform"],
    image: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=600",
    featured: false
  }
];

export const EventsSection: React.FC = () => {
  const handleRSVP = (eventId: number) => {
    // Add confetti or particle effect here
    console.log(`RSVP for event ${eventId}`);
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-tech font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-6 tracking-wider">
            Upcoming Events
          </h2>
          <p className="text-gray-300 text-xl font-body font-medium max-w-3xl mx-auto tracking-wide">
            Join us for exciting workshops, competitions, and networking opportunities 
            that will accelerate your tech journey.
          </p>
        </motion.div>

        {/* Timeline spine */}
        <div className="relative">
          <div className="absolute left-8 md:left-12 w-1 h-full bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 rounded-full"></div>

          <div className="space-y-12">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex items-start ml-20 md:ml-24"
              >
                {/* Timeline node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 0.5 }}
                  viewport={{ once: true }}
                  className={`absolute -left-12 md:-left-16 w-8 h-8 rounded-full border-4 border-white shadow-lg z-10 ${
                    event.featured 
                      ? 'bg-gradient-to-r from-cyan-400 to-purple-400 shadow-purple-500/50' 
                      : 'bg-gradient-to-r from-gray-400 to-gray-600 shadow-gray-500/50'
                  }`}
                >
                  {event.featured && (
                    <div className="absolute inset-1 bg-white rounded-full animate-pulse"></div>
                  )}
                </motion.div>

                {/* Event card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`w-full max-w-4xl bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border transition-all duration-300 ${
                    event.featured 
                      ? 'border-purple-400/30 hover:border-purple-400/50 hover:bg-white/10' 
                      : 'border-white/10 hover:border-white/20 hover:bg-white/8'
                  }`}
                >
                  <div className="md:flex">
                    {/* Event image */}
                    <div className="md:w-1/3 relative overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-48 md:h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                      {event.featured && (
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-cyan-400 to-purple-400 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Event content */}
                    <div className="md:w-2/3 p-8">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {event.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-2xl font-tech font-bold text-white mb-3 tracking-wide">{event.title}</h3>
                      <p className="text-gray-300 mb-6 font-body leading-relaxed tracking-wide">{event.description}</p>

                      {/* Event details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm font-body">
                        <div className="flex items-center text-gray-300 tracking-wide">
                          <Calendar size={16} className="mr-2 text-blue-400" />
                          <span>{event.date} • {event.time}</span>
                        </div>
                        <div className="flex items-center text-gray-300 tracking-wide">
                          <MapPin size={16} className="mr-2 text-green-400" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center text-gray-300 tracking-wide">
                          <Users size={16} className="mr-2 text-purple-400" />
                          <span>{event.attendees}/{event.maxAttendees} attendees</span>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
                        <div
                          className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                        ></div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-wrap gap-4">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleRSVP(event.id)}
                          className="flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-body font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 tracking-wide"
                        >
                          RSVP Now
                          <ExternalLink size={16} className="ml-2" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-3 border border-gray-400 text-gray-300 font-body font-medium rounded-lg hover:bg-white/10 hover:border-white/30 transition-all duration-300 tracking-wide"
                        >
                          Learn More
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10"
        >
          <h3 className="text-3xl font-tech font-bold text-white mb-4 tracking-wide">Don't Miss Out!</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto font-body tracking-wide">
            Stay updated with our latest events and workshops. Join our community to get early access 
            and exclusive opportunities.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-body font-semibold rounded-full hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 tracking-wide"
          >
            Join Techno Labs
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};