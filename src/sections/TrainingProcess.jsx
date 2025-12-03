// sections/TrainingProcess.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MessageCircle, 
  Headphones, 
  Users, 
  Target, 
  Video, 
  Award, 
  Mic,
  Globe,
  BarChart,
  FileText,
  Clock,
  CheckCircle,
  Sparkles,
  TrendingUp,
  Zap
} from 'lucide-react';

const TrainingProcess = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const processSteps = [
    {
      number: '01',
      icon: Mic,
      title: 'Foundation Building',
      description: 'Master pronunciation, vocabulary, and basic conversation skills through interactive exercises and audio drills.',
      features: [
        'Daily speaking exercises',
        'Pronunciation correction',
        '300+ essential vocabulary words',
        'Basic grammar fundamentals'
      ],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      delay: 0.2
    },
    {
      number: '02',
      icon: MessageCircle,
      title: 'Conversation Practice',
      description: 'Engage in real-life conversations with native speakers and AI-powered practice partners.',
      features: [
        'Live conversation sessions',
        'Role-play scenarios',
        'Group discussions',
        'Feedback from experts'
      ],
      color: 'from-violet-500 to-purple-500',
      bgColor: 'bg-violet-50',
      delay: 0.3
    },
    {
      number: '03',
      icon: Headphones,
      title: 'Listening Comprehension',
      description: 'Develop ear training with various accents, speeds, and contexts through curated audio materials.',
      features: [
        'Accent recognition',
        'Speed listening exercises',
        'Context understanding',
        'Note-taking practice'
      ],
      color: 'from-emerald-500 to-green-500',
      bgColor: 'bg-emerald-50',
      delay: 0.4
    },
    {
      number: '04',
      icon: Target,
      title: 'Business Communication',
      description: 'Master professional English for meetings, presentations, emails, and networking situations.',
      features: [
        'Professional presentations',
        'Business email writing',
        'Meeting participation',
        'Networking skills'
      ],
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
      delay: 0.5
    },
    {
      number: '05',
      icon: Globe,
      title: 'Cultural Fluency',
      description: 'Understand cultural nuances, idioms, and etiquette for effective global communication.',
      features: [
        'Cultural context training',
        'Idioms and expressions',
        'International etiquette',
        'Cross-cultural communication'
      ],
      color: 'from-rose-500 to-pink-500',
      bgColor: 'bg-rose-50',
      delay: 0.6
    },
    {
      number: '06',
      icon: Award,
      title: 'Certification & Mastery',
      description: 'Prepare for international exams and achieve fluency certification with personalized coaching.',
      features: [
        'IELTS/TOEFL preparation',
        'Final assessment',
        'Certification exam',
        'Lifetime access to resources'
      ],
      color: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-50',
      delay: 0.7
    }
  ];

  const highlights = [
    { icon: Users, value: '50+', label: 'Native Speaker Sessions' },
    { icon: Video, value: '100+', label: 'Hours of Live Practice' },
    { icon: BarChart, value: '95%', label: 'Success Rate' },
    { icon: FileText, value: '500+', label: 'Practice Materials' }
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/10 to-indigo-50/10"></div>
      
      {/* Animated Wave Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="wave" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path
                d="M-20 50 Q 0 20, 20 50 T 60 50 T 100 50"
                stroke="#0ea5e9"
                fill="none"
                strokeWidth="2"
                opacity="0.3"
              />
              <path
                d="M-20 70 Q 0 100, 20 70 T 60 70 T 100 70"
                stroke="#0ea5e9"
                fill="none"
                strokeWidth="2"
                opacity="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#wave)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-primary-50 border border-primary-200 mb-6">
            <Zap className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Immersive Learning Journey
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
            6-Month <span className="text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">Fluency Pathway</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Master spoken English through our structured, hands-on approach that combines 
            technology, expert guidance, and real-world practice. Learn by speaking, not just studying.
          </p>
        </motion.div>

        {/* Highlights Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20"
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50">
                  <highlight.icon className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-800">{highlight.value}</div>
                  <div className="text-sm text-neutral-500">{highlight.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Process Grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: step.delay, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className={`${step.bgColor} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20 relative overflow-hidden group`}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Number Badge */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: step.delay + 0.1 }}
                className="absolute top-6 right-6"
              >
                <div className="relative">
                  <div className="text-7xl font-black text-white/10">{step.number}</div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-2xl font-bold text-neutral-800">{step.number}</div>
                  </div>
                </div>
              </motion.div>

              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={inView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: step.delay + 0.2, type: "spring", stiffness: 200 }}
                className="mb-6"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: step.delay + 0.3 }}
                  className="text-2xl font-bold text-neutral-800 mb-4"
                >
                  {step.title}
                </motion.h3>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: step.delay + 0.4 }}
                  className="text-neutral-600 mb-6"
                >
                  {step.description}
                </motion.p>

                {/* Features List */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: step.delay + 0.5 }}
                  className="space-y-3"
                >
                  {step.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: step.delay + 0.6 + featureIndex * 0.1 }}
                      className="flex items-start space-x-3 group/item"
                    >
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0"
                      >
                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />
                      </motion.div>
                      <span className="text-neutral-700 group-hover/item:text-neutral-800 transition-colors">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Duration Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: step.delay + 0.9 }}
                  className="inline-flex items-center mt-6 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-white/40"
                >
                  <Clock className="w-4 h-4 text-primary-600 mr-2" />
                  <span className="text-sm font-medium text-primary-700">
                    {index === 0 ? 'Month 1-2' : 
                     index === 1 ? 'Month 3' :
                     index === 2 ? 'Month 4' :
                     index === 3 ? 'Month 5' :
                     index === 4 ? 'Month 6' : 'Final Assessment'}
                  </span>
                </motion.div>
              </div>

              {/* Hover Sparkles */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute"
                  style={{
                    top: `${20 + i * 15}%`,
                    left: `${10 + i * 20}%`,
                  }}
                >
                  <Sparkles className="w-4 h-4 text-primary-400/50" />
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden"
        >
          {/* Animated Background */}
          <div className="absolute inset-0">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -100, 0],
                  x: [0, Math.random() * 50 - 25, 0],
                }}
                transition={{
                  duration: Math.random() * 5 + 5,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Transform Your English Fluency?
            </h3>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join 500+ successful learners who transformed their communication skills 
              with our immersive 6-month program.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
              >
                <span>Start Free Trial Lesson</span>
                <TrendingUp className="w-5 h-5 ml-2" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Download Syllabus
              </motion.button>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-primary-200 text-sm mt-6"
            >
              Next cohort starts February 1, 2025 • Limited to 90 students
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainingProcess;