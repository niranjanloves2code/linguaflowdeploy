



// sections/ProgramDetails.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Award, 
  BookOpen, 
  Video,
  MessageCircle,
  Globe,
  ChevronRight,
  CheckCircle,
  Star,
  Quote
} from 'lucide-react';

const ProgramDetails = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const programFeatures = [
    {
      icon: Clock,
      label: 'Duration',
      value: '6 Months',
      description: 'Intensive learning journey',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Calendar,
      label: 'Next Batch',
      value: 'Feb 2025',
      description: 'Early bird enrollment open',
      color: 'from-violet-500 to-purple-500'
    },
    {
      icon: Globe,
      label: 'Format',
      value: 'Live Online',
      description: 'Interactive virtual classes',
      color: 'from-emerald-500 to-green-500'
    },
    {
      icon: Users,
      label: 'Batch Size',
      value: '90 Seats',
      description: 'Limited for personal attention',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const curriculumHighlights = [
    { icon: MessageCircle, text: 'Daily Conversational Practice' },
    { icon: Video, text: 'Live 1:1 Speaking Sessions' },
    { icon: BookOpen, text: 'Interactive Pronunciation Labs' },
    { icon: Award, text: 'Business Communication Skills' }
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/20 to-indigo-50/20"></div>
      
      {/* Animated Dots Pattern */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary-400"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-primary-50 border border-primary-200 mb-4">
            <Award className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Flagship Program
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-4">
            Program <span className="text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">Details</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Our comprehensive 6-month spoken English mastery program designed for 
            professionals, students, and global citizens.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Card - Program Overview */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Program Card */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/20">
              {/* Header Gradient */}
              <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 p-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                      Master English Fluency Program
                    </h3>
                    <p className="text-primary-100 text-lg">
                      Transform Your Communication Skills
                    </p>
                  </div>
                  <motion.div
                    whileHover={{ rotate: 180, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="hidden lg:block"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                      <MessageCircle className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>
                
                {/* Stats Bar - FIXED: Added proper grid for 4 items */}
                <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
                  {programFeatures.map((feature, index) => (
                    <motion.div
                      key={feature.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      whileHover={{ y: -3 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${feature.color}`}>
                          <feature.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-white">{feature.value}</div>
                          <div className="text-sm text-primary-100">{feature.label}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Program Body */}
              <div className="p-8">
                {/* Curriculum Highlights - FIXED: Added proper flex alignment */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-neutral-800 mb-6 flex items-center">
                    <BookOpen className="w-5 h-5 text-primary-600 mr-2" />
                    Curriculum Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {curriculumHighlights.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        whileHover={{ x: 5 }}
                        className="flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-primary-50/50 to-blue-50/50 hover:from-primary-100/50 hover:to-blue-100/50 transition-all duration-300 border border-primary-100/30"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-sm font-medium text-neutral-700">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Benefits List */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-neutral-800 mb-6 flex items-center">
                    <Star className="w-5 h-5 text-secondary-500 mr-2" />
                    What You'll Achieve
                  </h4>
                  <div className="space-y-3">
                    {[
                      'Confidence in professional presentations',
                      'Native-like pronunciation & accent',
                      'Business communication mastery',
                      'International exam preparation (IELTS/TOEFL)',
                      'Cultural fluency & global etiquette'
                    ].map((benefit, index) => (
                      <motion.div
                        key={benefit}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.6 + index * 0.05 }}
                        className="flex items-start space-x-3"
                      >
                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-neutral-700">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 }}
                  className="relative group"
                >
                  <button className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:from-primary-600 group-hover:to-primary-700 flex items-center justify-center">
                    <span>ENROLL NOW</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="ml-3"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </motion.span>
                  </button>
                  
                  {/* Button Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary-400 to-primary-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                  
                  <p className="text-center text-sm text-neutral-500 mt-3">
                    Early bird discount available until Dec 21, 2025
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-200/20 to-secondary-200/20 rounded-full -z-10 blur-xl"
            ></motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-200/10 to-indigo-200/10 rounded-full -z-10 blur-xl"
            ></motion.div>
          </motion.div>

          {/* Right Content - Instructor & Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Instructor Card */}
            <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-3xl p-8 shadow-xl border border-white/20">
              <div className="flex items-start space-x-6">
                {/* Instructor Image */}
                <div className="relative flex-shrink-0">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500 to-primary-700">
                    {/* Placeholder for instructor image */}
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-white font-bold text-2xl">SJ</div>
                    </div>
                  </div>
                  
                  {/* Verification Badge */}
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  
                  {/* Animated Ring */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 border-2 border-primary-300/30 rounded-2xl"
                  ></motion.div>
                </div>

                <div className="flex-1">
                  <div className="mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 mb-2">
                      <h3 className="text-2xl font-bold text-neutral-800">Sarah Johnson</h3>
                      <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mt-1 sm:mt-0">
                        Lead Instructor
                      </span>
                    </div>
                    <p className="text-lg text-primary-600 font-medium mb-2">
                      Former Cambridge English Examiner
                    </p>
                    <p className="text-neutral-600">
                      12+ years experience in teaching English as a second language. 
                      Specialized in accent reduction and business communication.
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: '4.9★', label: 'Rating' },
                      { value: '2K+', label: 'Students' },
                      { value: '15+', label: 'Countries' }
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="text-center"
                      >
                        <div className="text-xl font-bold text-primary-700">{stat.value}</div>
                        <div className="text-sm text-neutral-500">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quote */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
                className="mt-6 pt-6 border-t border-neutral-100"
              >
                <div className="flex items-start space-x-3">
                  <Quote className="w-6 h-6 text-primary-400 flex-shrink-0 mt-1" />
                  <p className="text-neutral-700 italic">
                    "Language is not just about words; it's about confidence. 
                    Our program transforms hesitation into fluent expression."
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Additional Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: Users,
                  title: 'Peer Learning',
                  description: 'Group discussions & practice partners',
                  iconColor: 'text-blue-600',
                  bgColor: 'bg-blue-100'
                },
                {
                  icon: Video,
                  title: 'Live Sessions',
                  description: 'Interactive online classes',
                  iconColor: 'text-violet-600',
                  bgColor: 'bg-violet-100'
                },
                {
                  icon: BookOpen,
                  title: 'Resources',
                  description: 'Comprehensive study materials',
                  iconColor: 'text-emerald-600',
                  bgColor: 'bg-emerald-100'
                },
                {
                  icon: Award,
                  title: 'Certification',
                  description: 'Internationally recognized',
                  iconColor: 'text-amber-600',
                  bgColor: 'bg-amber-100'
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20"
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <h4 className="font-bold text-neutral-800 mb-2">{feature.title}</h4>
                  <p className="text-sm text-neutral-500">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Timeline Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-6 border border-primary-100"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-neutral-800 mb-1">Limited Seats Available</h4>
                  <p className="text-sm text-neutral-600">Only 24 seats remaining for Feb 2025 batch</p>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full text-white text-sm font-bold whitespace-nowrap"
                >
                  24 LEFT
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgramDetails;