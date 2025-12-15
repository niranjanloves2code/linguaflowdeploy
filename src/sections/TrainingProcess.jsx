// sections/TrainingProcess.jsx
import { motion } from 'framer-motion';
import { useState } from 'react';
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
  Zap,
  ChevronRight,
  PlayCircle,
  Volume2,
  BookOpen,
  Users2,
  Briefcase,
  Globe2,
  Trophy
} from 'lucide-react';

const TrainingProcess = () => {
  const [activeStep, setActiveStep] = useState(0);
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
        { icon: Volume2, text: 'Daily speaking exercises', color: 'text-blue-500' },
        { icon: Mic, text: 'Pronunciation correction', color: 'text-cyan-500' },
        { icon: BookOpen, text: '300+ essential vocabulary words', color: 'text-blue-400' },
        { icon: FileText, text: 'Basic grammar fundamentals', color: 'text-indigo-500' }
      ],
      duration: 'Month 1-2',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200'
    },
    {
      number: '02',
      icon: MessageCircle,
      title: 'Conversation Practice',
      description: 'Engage in real-life conversations with native speakers and AI-powered practice partners.',
      features: [
        { icon: Users2, text: 'Live conversation sessions', color: 'text-violet-500' },
        { icon: PlayCircle, text: 'Role-play scenarios', color: 'text-purple-500' },
        { icon: Users, text: 'Group discussions', color: 'text-violet-400' },
        { icon: CheckCircle, text: 'Feedback from experts', color: 'text-emerald-500' }
      ],
      duration: 'Month 3',
      color: 'from-violet-500 to-purple-500',
      bgColor: 'bg-gradient-to-br from-violet-50 to-purple-50',
      borderColor: 'border-violet-200'
    },
    {
      number: '03',
      icon: Headphones,
      title: 'Listening Comprehension',
      description: 'Develop ear training with various accents, speeds, and contexts through curated audio materials.',
      features: [
        { icon: Globe2, text: 'Accent recognition', color: 'text-emerald-500' },
        { icon: Zap, text: 'Speed listening exercises', color: 'text-green-500' },
        { icon: Brain, text: 'Context understanding', color: 'text-teal-500' },
        { icon: FileText, text: 'Note-taking practice', color: 'text-emerald-600' }
      ],
      duration: 'Month 4',
      color: 'from-emerald-500 to-green-500',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-green-50',
      borderColor: 'border-emerald-200'
    },
    {
      number: '04',
      icon: Target,
      title: 'Business Communication',
      description: 'Master professional English for meetings, presentations, emails, and networking situations.',
      features: [
        { icon: Briefcase, text: 'Professional presentations', color: 'text-amber-500' },
        { icon: FileText, text: 'Business email writing', color: 'text-orange-500' },
        { icon: Users, text: 'Meeting participation', color: 'text-amber-400' },
        { icon: Globe, text: 'Networking skills', color: 'text-yellow-500' }
      ],
      duration: 'Month 5',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50',
      borderColor: 'border-amber-200'
    },
    {
      number: '05',
      icon: Globe,
      title: 'Cultural Fluency',
      description: 'Understand cultural nuances, idioms, and etiquette for effective global communication.',
      features: [
        { icon: Globe2, text: 'Cultural context training', color: 'text-rose-500' },
        { icon: MessageCircle, text: 'Idioms and expressions', color: 'text-pink-500' },
        { icon: Users, text: 'International etiquette', color: 'text-rose-400' },
        { icon: Globe, text: 'Cross-cultural communication', color: 'text-red-500' }
      ],
      duration: 'Month 6',
      color: 'from-rose-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-rose-50 to-pink-50',
      borderColor: 'border-rose-200'
    },
    {
      number: '06',
      icon: Award,
      title: 'Certification & Mastery',
      description: 'Prepare for international exams and achieve fluency certification with personalized coaching.',
      features: [
        { icon: Trophy, text: 'IELTS/TOEFL preparation', color: 'text-indigo-500' },
        { icon: BarChart, text: 'Final assessment', color: 'text-blue-500' },
        { icon: Award, text: 'Certification exam', color: 'text-indigo-400' },
        { icon: BookOpen, text: 'Lifetime access to resources', color: 'text-violet-500' }
      ],
      duration: 'Final Assessment',
      color: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-gradient-to-br from-indigo-50 to-blue-50',
      borderColor: 'border-indigo-200'
    }
  ];

  const activeStepData = processSteps[activeStep];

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
              Interactive Learning Pathway
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
            Your <span className="text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">Fluency Journey</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Click on each phase to explore our comprehensive 6-month program structure 
            designed to transform your English communication skills.
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Vertical Menu */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-1">
                <h3 className="text-lg font-bold text-neutral-800 mb-4 px-4 pt-4">
                  Training Phases
                </h3>
                
                <div className="space-y-2">
                  {processSteps.map((step, index) => (
                    <motion.button
                      key={step.number}
                      onClick={() => setActiveStep(index)}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                        activeStep === index 
                          ? `${step.bgColor} border-l-4 ${step.borderColor.replace('border-', 'border-l-')} shadow-md` 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <motion.div
                            animate={{ 
                              scale: activeStep === index ? 1.1 : 1,
                              rotate: activeStep === index ? [0, 10, -10, 0] : 0
                            }}
                            transition={{ duration: 0.3 }}
                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center`}
                          >
                            <step.icon className="w-5 h-5 text-white" />
                          </motion.div>
                          
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-semibold text-gray-500">
                                {step.number}
                              </span>
                              <h4 className="font-bold text-neutral-800">
                                {step.title}
                              </h4>
                            </div>
                            <div className="flex items-center space-x-1 mt-1">
                              <Clock className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-500">{step.duration}</span>
                            </div>
                          </div>
                        </div>
                        
                        <motion.div
                          animate={{ 
                            x: activeStep === index ? 5 : 0,
                            opacity: activeStep === index ? 1 : 0.5
                          }}
                        >
                          <ChevronRight className={`w-5 h-5 ${
                            activeStep === index 
                              ? 'text-primary-600' 
                              : 'text-gray-300'
                          }`} />
                        </motion.div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Progress Indicator */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl border border-primary-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-primary-700">
                      Program Progress
                    </span>
                    <span className="text-sm font-bold text-primary-800">
                      {Math.round((activeStep + 1) / 6 * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-primary-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${((activeStep + 1) / 6) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                    />
                  </div>
                  <p className="text-xs text-primary-600 mt-2">
                    Currently viewing: Phase {activeStep + 1} of 6
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Active Step Content */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className={`${activeStepData.bgColor} rounded-3xl shadow-2xl border ${activeStepData.borderColor} overflow-hidden`}>
              {/* Header */}
              <div className="p-8 border-b border-white/20">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activeStepData.color} flex items-center justify-center shadow-lg`}
                    >
                      <activeStepData.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <div>
                      <div className="flex items-center space-x-3">
                        <span className="px-3 py-1 rounded-full bg-white/80 text-sm font-semibold text-primary-700">
                          {activeStepData.number}
                        </span>
                        <span className="text-sm font-medium text-gray-500">
                          {activeStepData.duration}
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-neutral-800 mt-2">
                        {activeStepData.title}
                      </h3>
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <div className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-white/40">
                      <span className="text-sm font-semibold text-primary-700">
                        Phase {activeStep + 1}
                      </span>
                    </div>
                  </motion.div>
                </div>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-neutral-700 leading-relaxed"
                >
                  {activeStepData.description}
                </motion.p>
              </div>

              {/* Features Grid */}
              <div className="p-8">
                <h4 className="text-xl font-bold text-neutral-800 mb-6">
                  What You'll Master
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeStepData.features.map((feature, index) => (
                    <motion.div
                      key={feature.text}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-white/40 hover:shadow-xl transition-all duration-300 group"
                    >
                      <div className="flex items-start space-x-4">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className="flex-shrink-0"
                        >
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                            <feature.icon className={`w-6 h-6 ${feature.color}`} />
                          </div>
                        </motion.div>
                        
                        <div className="flex-1">
                          <h5 className="font-bold text-neutral-800 mb-2">
                            {feature.text}
                          </h5>
                          <p className="text-sm text-gray-600">
                            {activeStep === 0 && index === 0 && 'Practice makes perfect with daily structured exercises'}
                            {activeStep === 0 && index === 1 && 'Get instant feedback on your pronunciation'}
                            {activeStep === 0 && index === 2 && 'Learn essential vocabulary for daily conversations'}
                            {activeStep === 0 && index === 3 && 'Build strong grammar foundations'}
                            
                            {activeStep === 1 && index === 0 && 'Live sessions with native speakers'}
                            {activeStep === 1 && index === 1 && 'Practice real-life scenarios'}
                            {activeStep === 1 && index === 2 && 'Join diverse group conversations'}
                            {activeStep === 1 && index === 3 && 'Personalized expert guidance'}
                            
                            {activeStep === 2 && index === 0 && 'Train your ear for different accents'}
                            {activeStep === 2 && index === 1 && 'Understand fast-paced speech'}
                            {activeStep === 2 && index === 2 && 'Grasp meaning from context'}
                            {activeStep === 2 && index === 3 && 'Develop effective note-taking skills'}
                            
                            {activeStep === 3 && index === 0 && 'Master professional presentation skills'}
                            {activeStep === 3 && index === 1 && 'Write effective business emails'}
                            {activeStep === 3 && index === 2 && 'Participate confidently in meetings'}
                            {activeStep === 3 && index === 3 && 'Build professional networks'}
                            
                            {activeStep === 4 && index === 0 && 'Understand cultural differences'}
                            {activeStep === 4 && index === 1 && 'Learn common idioms and expressions'}
                            {activeStep === 4 && index === 2 && 'Master international business etiquette'}
                            {activeStep === 4 && index === 3 && 'Communicate effectively across cultures'}
                            
                            {activeStep === 5 && index === 0 && 'Prepare for international exams'}
                            {activeStep === 5 && index === 1 && 'Comprehensive final evaluation'}
                            {activeStep === 5 && index === 2 && 'Achieve official certification'}
                            {activeStep === 5 && index === 3 && 'Continue learning with lifetime access'}
                          </p>
                        </div>
                        
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 pt-8 border-t border-gray-100 flex flex-wrap gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
                  >
                    <PlayCircle className="w-5 h-5 mr-2" />
                    View Sample Lesson
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 flex items-center"
                  >
                    <BookOpen className="w-5 h-5 mr-2" />
                    Download Materials
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-white/50 backdrop-blur-sm text-gray-700 font-semibold rounded-xl hover:bg-white transition-all duration-300 border border-gray-200 flex items-center"
                  >
                    <Users className="w-5 h-5 mr-2" />
                    Book Live Session
                  </motion.button>
                </motion.div>
              </div>
            </div>

            {/* Navigation Hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-center"
            >
              <p className="text-sm text-gray-500">
                Click on any phase in the menu to explore different stages of your fluency journey
              </p>
            </motion.div>
          </motion.div>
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

// Add missing Brain icon component
const Brain = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
  </svg>
);

export default TrainingProcess;