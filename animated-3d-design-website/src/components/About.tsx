import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    number: '01',
    title: 'Discuss',
    description: 'Share your vision and requirements with us. We listen carefully to understand your brand.',
    icon: '💬',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Our expert designers create stunning concepts tailored to your specific needs.',
    icon: '✏️',
  },
  {
    number: '03',
    title: 'Review',
    description: 'Review the designs and provide feedback. We iterate until you are fully satisfied.',
    icon: '🔍',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Receive your final designs in all required formats, ready for print or digital use.',
    icon: '🚀',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#6C63FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#00D2FF]/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-[#6C63FF] mb-4">
              About Us
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold font-space mb-6">
              Your Trusted <span className="gradient-text">Design Partner</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              <strong className="text-white">SR Printing and Supply</strong> is a professional graphics design service provider dedicated to delivering high-quality design solutions. With years of experience in the industry, we understand what makes a design truly impactful.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              From stunning logos to professional business cards, eye-catching banners to elegant packaging — we bring your creative vision to life with precision and passion. Our commitment to excellence has earned us the trust of hundreds of satisfied clients.
            </p>

            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Fast Delivery', icon: '⚡' },
                { label: 'Unlimited Revisions', icon: '🔄' },
                { label: 'Affordable Pricing', icon: '💰' },
                { label: 'Print Ready Files', icon: '🖨️' },
              ].map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 p-3 rounded-xl glass"
                >
                  <span className="text-xl">{feature.icon}</span>
                  <span className="text-sm text-gray-300">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main card */}
              <div className="glass rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#6C63FF]/20 to-transparent rounded-bl-full" />
                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#00D2FF] flex items-center justify-center mb-6 shadow-xl">
                    <span className="text-3xl font-bold text-white font-space">SR</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white font-space mb-2">SR Printing & Supply</h3>
                  <p className="text-gray-400 mb-6">Professional Graphics Design Services</p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#6C63FF]/20 flex items-center justify-center">
                        <svg className="w-5 h-5 text-[#6C63FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-sm text-white">srprinting0017@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#00D2FF]/20 flex items-center justify-center">
                        <svg className="w-5 h-5 text-[#00D2FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-sm text-white">01712304337</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#FF6584]/20 flex items-center justify-center">
                        <svg className="w-5 h-5 text-[#FF6584]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Hours</p>
                        <p className="text-sm text-white">24/7 Available</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6584] to-[#FF6347] flex items-center justify-center shadow-xl"
              >
                <span className="text-2xl">🎨</span>
              </motion.div>
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00D2FF] to-[#6C63FF] flex items-center justify-center shadow-xl"
              >
                <span className="text-2xl">✨</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl sm:text-4xl font-bold font-space mb-4">
            How It <span className="gradient-text">Works</span>
          </h3>
          <p className="text-gray-400 max-w-xl mx-auto">
            Simple 4-step process to get your perfect design
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
              className="relative group"
            >
              <div className="glass rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 h-full">
                <div className="text-3xl mb-4">{step.icon}</div>
                <div className="text-xs text-[#6C63FF] font-bold mb-2 font-space">{step.number}</div>
                <h4 className="text-lg font-bold text-white mb-2 font-space">{step.title}</h4>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 text-gray-600">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
