// sections/HeroSection.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Globe, Users, Clock, Volume2, Target, Award, GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';

const HeroSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      };

      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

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
      value: '90 Available',
      description: 'Limited batch size',
    },
  ];

  const stats = [
    { icon: Volume2, value: '100%', label: 'Speaking Focus' },
    { icon: Target, value: '50+', label: 'Real Scenarios' },
    { icon: Award, value: '95%', label: 'Success Rate' },
  ];

  return (
    <section className="relative min-h-screen pt-24 pb-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 opacity-20"
            initial={{
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: [null, Math.random() * 100 - 50],
              x: [null, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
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
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="block text-neutral-800">Communicate</span>
              <span className="block text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">
                With Confidence
              </span>
              <span className="block text-neutral-700 text-3xl md:text-4xl mt-4">
                Master Spoken English
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-neutral-600 mb-12 max-w-2xl"
            >
              Transform your English speaking skills through our immersive 
              6-month program designed for professionals, students, and 
              aspiring communicators. Build fluency that opens doors globally.
            </motion.p>

            {/* Features */}
            {/* <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"></div> */}
            {/* <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12"> */}
            <div className="grid sm:grid-cols-2 gap-6 lg:gap-10 mb-12 items-start">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50">
                      <feature.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">
                        {feature.label}
                      </div>
                      <div className="text-xl font-bold text-neutral-800 mb-1">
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

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-3 gap-6"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="w-5 h-5 text-primary-500 mr-2" />
                    <div className="text-2xl font-bold text-primary-700">
                      {stat.value}
                    </div>
                  </div>
                  <div className="text-sm text-neutral-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: 10 }}
            animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              {/* Main Image Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-400/20">
                {/* Academic-themed illustration placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Speech bubbles */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-20 left-10 w-24 h-24 bg-white rounded-3xl rounded-tr-none shadow-xl flex items-center justify-center"
                    >
                      <span className="text-primary-600 font-bold">Hello!</span>
                    </motion.div>
                    
                    <motion.div
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                      className="absolute top-40 right-16 w-32 h-20 bg-gradient-to-r from-primary-100 to-white rounded-3xl rounded-bl-none shadow-xl flex items-center justify-center"
                    >
                      <span className="text-primary-700 font-semibold">Confidence</span>
                    </motion.div>

                    {/* Book stack */}
                    <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="absolute w-48 h-8 bg-gradient-to-r from-primary-400 to-primary-600 rounded-lg shadow-lg"
                          style={{
                            bottom: i * 10,
                            left: i * 2 - 4,
                            transform: `rotate(${i * 0.5}deg)`,
                          }}
                        >
                          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-6 bg-white/20 rounded"></div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Graduation cap */}
                    <motion.div
                      animate={{ rotate: [0, 5, 0, -5, 0] }}
                      transition={{ duration: 8, repeat: Infinity }}
                      className="absolute top-32 left-1/2 transform -translate-x-1/2"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center shadow-xl">
                        <GraduationCap className="w-10 h-10 text-white" />
                      </div>
                    </motion.div>

                    {/* World map background */}
                    <div className="absolute inset-0 opacity-10">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,50 Q25,40 50,50 T100,50" stroke="#0ea5e9" fill="none" opacity="0.3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative border */}
              <div className="absolute inset-0 rounded-3xl border-2 border-white/30"></div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute top-10 right-10 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 flex items-center justify-center"
              >
                <Globe className="w-8 h-8 text-primary-600" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-10 left-10 w-14 h-14 bg-secondary-100/30 backdrop-blur-sm rounded-2xl border border-secondary-200/30 flex items-center justify-center"
              >
                <Volume2 className="w-6 h-6 text-secondary-600" />
              </motion.div>
            </div>

            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-400/20 to-secondary-400/20 blur-3xl rounded-3xl -z-10"></div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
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