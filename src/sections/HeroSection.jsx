// sections/HeroSection.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Globe, Users, Clock, Volume2, Target, Award } from 'lucide-react';

const HeroSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Clock,
      label: 'Duration',
      value: '6 Months',
      description: 'Intensive learning program',
    },
    {
      icon: Globe,
      label: 'Mode',
      value: 'Online',
      description: 'Live interactive sessions',
    },
    {
      icon: Users,
      label: 'Seats',
      value: '60 Available',
      description: 'Limited batch size',
    },
  ];

  const stats = [
    { icon: Volume2, value: '100%', label: 'Speaking Focus' },
    { icon: Target, value: '50+', label: 'Real Scenarios' },
    { icon: Award, value: '95%', label: 'Success Rate' },
  ];

  return (
    <section className="relative min-h-screen pt-20 pb-16 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-120px)]">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="pt-8 lg:pt-12"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-secondary-100 to-secondary-50 border border-secondary-200 mb-8"
            >
              <Calendar className="w-4 h-4 text-secondary-600 mr-2" />
              <span className="text-sm font-medium text-secondary-700">
                Early Bird Enrollment Open
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight tracking-tight">
                <span className="block text-neutral-800 font-serif">Communicate</span>
                <span className="block text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text font-serif mt-2">
                  With Confidence
                </span>
              </h1>
              
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl md:text-3xl text-neutral-700 font-medium"
              >
                Master Spoken English
              </motion.h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-neutral-600 mb-12 max-w-2xl leading-relaxed"
            >
              Transform your English speaking skills through our immersive 
              6-month program designed for professionals, students, and 
              aspiring communicators. Build fluency that opens doors globally.
            </motion.p>

            {/* Features - Flex Layout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-12"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="flex-1 min-w-0"
                  >
                    <div className="bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 h-full">
                      {/* Icon Container */}
                      <div className="flex items-center justify-center mb-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50">
                          <feature.icon className="w-6 h-6 text-primary-600" />
                        </div>
                      </div>
                      
                      {/* Text Content - Stacked */}
                      <div className="text-center">
                        <div className="text-sm text-neutral-500 mb-1 font-medium">
                          {feature.label}
                        </div>
                        <div className="text-xl font-bold text-neutral-800 mb-2">
                          {feature.value}
                        </div>
                        <div className="text-xs text-neutral-400">
                          {feature.description}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="pt-6 border-t border-gray-200/50"
            >
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="text-center">
                    <div className="flex flex-col items-center">
                      <div className="mb-2">
                        <stat.icon className="w-5 h-5 text-primary-500" />
                      </div>
                      <div className="text-xl font-bold text-primary-700 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-neutral-500 font-medium">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image - Corporate Teaching */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
              {/* Image Container */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80"
                  alt="Corporate English training session with professionals"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Image Label */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 max-w-xs">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                      <Globe className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Global Communication Training</p>
                      <p className="text-xs text-gray-600">Professional environment</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-white/50 -m-2"></div>
            
            {/* Corner accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl -z-10 opacity-20 blur-xl"></div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <div className="text-sm text-neutral-500 mb-2">Scroll to explore</div>
            <div className="w-6 h-10 border-2 border-neutral-300 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-3 bg-primary-500 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;