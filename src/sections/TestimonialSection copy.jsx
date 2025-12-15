// sections/TestimonialSection.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote, Award, Users, Target, TrendingUp, Star } from 'lucide-react';

const TestimonialSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    {
      icon: TrendingUp,
      value: "98%",
      label: "Fluency Improvement",
      description: "Average speaking improvement",
      delay: 0.3
    },
    {
      icon: Users,
      value: "500+",
      label: "Students Empowered",
      description: "Global learners transformed",
      delay: 0.4
    },
    {
      icon: Target,
      value: "50+",
      label: "Countries Reached",
      description: "International learners",
      delay: 0.5
    },
    {
      icon: Star,
      value: "4.9/5",
      label: "Student Rating",
      description: "Based on 300+ reviews",
      delay: 0.6
    }
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-blue-50/30"></div>
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #0ea5e9 1px, transparent 1px),
                           linear-gradient(to bottom, #0ea5e9 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content - CEO Message */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Quote Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="absolute -top-4 -left-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl flex items-center justify-center shadow-lg">
                <Quote className="w-8 h-8 text-primary-600" />
              </div>
            </motion.div>

            {/* Main Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl border border-white/20">
              <div className="mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold text-neutral-800 mb-4">
                  We built LinguaFlow because fluency can't be taught through textbooks alone.
                </h2>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  The only real way to master spoken English is by speaking – 
                  by conversing, making mistakes, receiving feedback, and trying again. 
                  Our immersive approach transforms passive learners into confident speakers.
                </p>
              </div>

              {/* CEO Info */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  {/* CEO Profile Image - Using placeholder with gradient */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 relative overflow-hidden">
                    {/* Initials as placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl">
                      AS
                    </div>
                    
                    {/* Decorative rings */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 border-2 border-primary-300/30 rounded-full"
                    ></motion.div>
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-2 border-2 border-primary-200/20 rounded-full"
                    ></motion.div>
                  </div>
                  
                  {/* Verified Badge */}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center">
                    <Award className="w-3 h-3 text-white" />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="text-xl font-bold text-neutral-800">Alex Sterling</h3>
                    <div className="w-1 h-1 bg-neutral-300 rounded-full"></div>
                    <span className="text-sm text-primary-600 font-medium">CEO & Founder</span>
                  </div>
                  <p className="text-neutral-500 text-sm">
                    Former Cambridge English Instructor • 15+ Years Experience
                  </p>
                </div>
              </div>

              {/* Signature */}
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: "100%" } : { width: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="mt-8 pt-6 border-t border-neutral-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-primary-700 font-bold tracking-wider">LINGUAFLOW</div>
                    <div className="text-xs text-neutral-400">Spoken English Academy</div>
                  </div>
                  <div className="text-sm text-neutral-500 italic">
                    Transforming communication since 2015
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-secondary-100/30 to-primary-100/30 rounded-3xl -z-10 blur-xl"
            ></motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-br from-primary-100/20 to-blue-100/20 rounded-2xl -z-10 blur-xl"
            ></motion.div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: stat.delay, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 h-full">
                  {/* Icon Container with Animation */}
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="relative mb-4"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-secondary-400/20 rounded-xl blur-sm group-hover:blur-md transition-all duration-300"></div>
                    <div className="relative w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-md">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </motion.div>

                  {/* Stat Number with Counting Animation */}
                  <div className="mb-2">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: stat.delay + 0.2 }}
                      className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary-700 to-primary-900 bg-clip-text text-transparent"
                    >
                      {stat.value}
                    </motion.div>
                  </div>

                  {/* Label */}
                  <div className="text-lg font-semibold text-neutral-800 mb-1">
                    {stat.label}
                  </div>
                  
                  {/* Description */}
                  <div className="text-sm text-neutral-500">
                    {stat.description}
                  </div>

                  {/* Progress Bar */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: "100%" } : { width: 0 }}
                    transition={{ delay: stat.delay + 0.3, duration: 1 }}
                    className="mt-4 h-1 bg-gradient-to-r from-primary-300 to-primary-500 rounded-full"
                  ></motion.div>
                </div>

                {/* Floating Particles */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 0.3, scale: 1 } : {}}
                    transition={{ delay: stat.delay + i * 0.1 }}
                    className="absolute w-2 h-2 bg-primary-400 rounded-full"
                    style={{
                      top: `${20 + i * 15}px`,
                      right: `${10 + i * 10}px`,
                    }}
                  ></motion.div>
                ))}
              </motion.div>
            ))}

            {/* Achievement Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="col-span-2 mt-8"
            >
              <div className="bg-gradient-to-r from-primary-50/50 to-blue-50/50 rounded-2xl p-6 border border-primary-100">
                <div className="flex flex-wrap items-center justify-center gap-6">
                  {/* Partner Logos - Using placeholders */}
                  {[
                    { name: "Cambridge", color: "from-red-500 to-red-600" },
                    { name: "British Council", color: "from-blue-500 to-blue-600" },
                    { name: "IELTS", color: "from-green-500 to-green-600" },
                    { name: "TOEFL", color: "from-purple-500 to-purple-600" }
                  ].map((partner, index) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      whileHover={{ y: -3 }}
                      className="flex flex-col items-center"
                    >
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${partner.color} flex items-center justify-center shadow-lg mb-2`}>
                        <div className="text-white font-bold text-sm">{partner.name.charAt(0)}</div>
                      </div>
                      <span className="text-xs font-medium text-neutral-600">{partner.name}</span>
                    </motion.div>
                  ))}
                </div>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.3 }}
                  className="text-center text-sm text-neutral-500 mt-4"
                >
                  Recognized and partnered with global language education leaders
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative Lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.5, duration: 1 }}
          className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-64 bg-gradient-to-b from-transparent via-primary-300 to-transparent"
        ></motion.div>
        
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ delay: 0.7, duration: 1 }}
          className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-primary-300 to-transparent"
        ></motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;