import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const plans = [
  {
    name: 'Basic',
    price: '৳2,999',
    description: 'Perfect for small projects and startups',
    features: [
      '1 Design Concept',
      '2 Revisions',
      'High-Resolution Files',
      'PNG & JPG Format',
      '3 Days Delivery',
    ],
    gradient: 'from-[#6C63FF] to-[#8B7FFF]',
    popular: false,
  },
  {
    name: 'Professional',
    price: '৳5,999',
    description: 'Best for established businesses',
    features: [
      '3 Design Concepts',
      '5 Revisions',
      'All File Formats',
      'Source Files (AI/PSD)',
      'Print Ready Files',
      '2 Days Delivery',
    ],
    gradient: 'from-[#6C63FF] to-[#00D2FF]',
    popular: true,
  },
  {
    name: 'Premium',
    price: '৳9,999',
    description: 'Complete branding solution',
    features: [
      '5 Design Concepts',
      'Unlimited Revisions',
      'All File Formats',
      'Source Files',
      'Brand Guidelines',
      'Social Media Kit',
      'Priority Support',
      '1 Day Delivery',
    ],
    gradient: 'from-[#FF6584] to-[#FF6347]',
    popular: false,
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#6C63FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6584]/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-[#FF6584] mb-4">
            Pricing Plans
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-space mb-4">
            Affordable <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan that fits your needs. All plans include professional quality designs.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative glass rounded-2xl p-8 ${plan.popular ? 'ring-2 ring-[#6C63FF]/50 md:-my-4 md:py-12' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-gradient-to-r from-[#6C63FF] to-[#00D2FF] rounded-full text-xs font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-white font-space mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-4xl font-bold gradient-text font-space`}>{plan.price}</span>
                  <span className="text-gray-500 text-sm">/project</span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#6C63FF]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-[#6C63FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`block w-full py-3 rounded-xl text-center font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[#6C63FF] to-[#00D2FF] text-white shadow-lg hover:shadow-[#6C63FF]/25'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                Get Started
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
