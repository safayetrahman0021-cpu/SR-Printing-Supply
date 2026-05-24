import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const categories = ['All', 'Logo', 'Banner', 'Business Card', 'Social Media', 'Print'];

const projects = [
  {
    title: 'Modern Tech Logo',
    category: 'Logo',
    gradient: 'from-[#6C63FF] to-[#00D2FF]',
    icon: '🎨',
  },
  {
    title: 'Restaurant Banner',
    category: 'Banner',
    gradient: 'from-[#FF6584] to-[#FF6347]',
    icon: '🖼️',
  },
  {
    title: 'Corporate Card',
    category: 'Business Card',
    gradient: 'from-[#FFD700] to-[#FFA500]',
    icon: '💼',
  },
  {
    title: 'Fitness Brand',
    category: 'Logo',
    gradient: 'from-[#00D2FF] to-[#6C63FF]',
    icon: '🏋️',
  },
  {
    title: 'Social Campaign',
    category: 'Social Media',
    gradient: 'from-[#9B59B6] to-[#6C63FF]',
    icon: '📱',
  },
  {
    title: 'Product Packaging',
    category: 'Print',
    gradient: 'from-[#FF6347] to-[#FF6584]',
    icon: '📦',
  },
  {
    title: 'Event Flyer',
    category: 'Print',
    gradient: 'from-[#00D2FF] to-[#9B59B6]',
    icon: '🎉',
  },
  {
    title: 'Instagram Post',
    category: 'Social Media',
    gradient: 'from-[#FFA500] to-[#FF6347]',
    icon: '📸',
  },
  {
    title: 'E-commerce Banner',
    category: 'Banner',
    gradient: 'from-[#6C63FF] to-[#FF6584]',
    icon: '🛒',
  },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6C63FF]/3 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-[#FF6584] mb-4">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-space mb-4">
            Creative <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Browse through our collection of stunning designs crafted with passion and precision.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#6C63FF] to-[#00D2FF] text-white shadow-lg'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Card Background */}
              <div className={`aspect-[4/3] bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between relative`}>
                {/* Decorative shapes */}
                <div className="absolute top-4 right-4 w-20 h-20 border border-white/10 rounded-full" />
                <div className="absolute bottom-4 left-4 w-12 h-12 border border-white/10 rounded-lg rotate-45" />
                
                {/* Icon */}
                <div className="text-5xl mb-4">{project.icon}</div>
                
                {/* Overlay on hover */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: hoveredIndex === i ? 1 : 0,
                  }}
                  className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: hoveredIndex === i ? 1 : 0.8 }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <p className="text-white font-semibold">View Details</p>
                  </motion.div>
                </motion.div>
              </div>

              {/* Card Info */}
              <div className="glass p-4">
                <h3 className="text-white font-semibold font-space">{project.title}</h3>
                <p className="text-gray-400 text-sm">{project.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
