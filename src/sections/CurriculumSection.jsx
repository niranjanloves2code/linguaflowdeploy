// sections/CurriculumSection.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  BookOpen, 
  Mic, 
  Headphones, 
  MessageCircle, 
  FileText, 
  Globe, 
  Users, 
  Video,
  Target,
  Award,
  Clock,
  CheckCircle,
  Sparkles,
  TrendingUp,
  Zap,
  Brain,
  GraduationCap,
  PenTool,
  Volume2
} from 'lucide-react';

const CurriculumSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const tools = [
    { name: 'Pronunciation Lab', icon: Volume2, category: 'Speaking Practice', color: 'from-blue-500 to-cyan-500' },
    { name: 'Dialogue Simulator', icon: MessageCircle, category: 'Conversation', color: 'from-violet-500 to-purple-500' },
    { name: 'Accent Trainer', icon: Globe, category: 'Pronunciation', color: 'from-emerald-500 to-green-500' },
    { name: 'Grammar Checker', icon: PenTool, category: 'Writing', color: 'from-amber-500 to-orange-500' },
    { name: 'Vocabulary Builder', icon: BookOpen, category: 'Learning', color: 'from-rose-500 to-pink-500' },
    { name: 'Listening Drills', icon: Headphones, category: 'Comprehension', color: 'from-indigo-500 to-blue-500' }
  ];

  const techniques = [
    { name: 'Accent Reduction', icon: Mic, description: 'Master neutral pronunciation' },
    { name: 'Conversation Flow', icon: MessageCircle, description: 'Natural dialogue techniques' },
    { name: 'Active Listening', icon: Headphones, description: 'Comprehension strategies' },
    { name: 'Public Speaking', icon: Volume2, description: 'Confidence building' },
    { name: 'Business Writing', icon: FileText, description: 'Professional communication' },
    { name: 'Cultural Context', icon: Globe, description: 'Global communication skills' }
  ];

  const term1Modules = [
    { title: 'Foundation & Pronunciation', topics: [
      'Phonetics & IPA Training',
      'Vowel & Consonant Sounds',
      'Stress & Intonation Patterns',
      'Daily Speaking Drills'
    ], icon: Volume2, color: 'blue' },
    { title: 'Basic Conversation Skills', topics: [
      'Greetings & Introductions',
      'Everyday Situations',
      'Asking & Answering Questions',
      'Small Talk Mastery'
    ], icon: MessageCircle, color: 'violet' },
    { title: 'Listening Comprehension', topics: [
      'Accent Recognition',
      'Speed Listening',
      'Context Understanding',
      'Note-taking Practice'
    ], icon: Headphones, color: 'emerald' }
  ];

  const term2Modules = [
    { title: 'Business Communication', topics: [
      'Professional Presentations',
      'Meeting Participation',
      'Email Etiquette',
      'Negotiation Skills'
    ], icon: Target, color: 'amber' },
    { title: 'Advanced Conversation', topics: [
      'Debates & Discussions',
      'Expressing Opinions',
      'Storytelling Techniques',
      'Humour & Sarcasm'
    ], icon: Users, color: 'rose' },
    { title: 'Exam Preparation', topics: [
      'IELTS Speaking Test',
      'TOEFL Preparation',
      'Interview Skills',
      'Final Assessment'
    ], icon: Award, color: 'indigo' }
  ];

  const milestones = [
    { number: '3000+', label: 'Words Mastered', icon: BookOpen },
    { number: '100+', label: 'Conversation Hours', icon: MessageCircle },
    { number: '50+', label: 'Native Speakers', icon: Users },
    { number: '95%', label: 'Success Rate', icon: Award }
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/5 to-indigo-50/5">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #0ea5e9 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}></div>
        </div>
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
            <GraduationCap className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Comprehensive Curriculum
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
            English Fluency <span className="text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">Curriculum</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            A structured 6-month journey from foundation to mastery, combining modern tools, 
            proven techniques, and hands-on practice.
          </p>
        </motion.div>

        {/* Learning Tools & Techniques - Side by Side */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Learning Tools - Left Column */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:flex-1"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-neutral-800">Learning Tools</h3>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-primary-500" />
                  <span className="text-sm font-medium text-primary-600">Interactive Platform</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 group"
                  >
                    <div className="flex flex-col items-center text-center">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-3`}
                      >
                        <tool.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <h4 className="font-bold text-neutral-800 mb-1">{tool.name}</h4>
                      <p className="text-xs text-neutral-500">{tool.category}</p>
                      
                      {/* Hover Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Learning Techniques - Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:flex-1"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-neutral-800">Learning Techniques</h3>
                <div className="flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-secondary-500" />
                  <span className="text-sm font-medium text-secondary-600">Proven Methods</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {techniques.map((technique, index) => (
                  <motion.div
                    key={technique.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="bg-white rounded-xl p-4 shadow-md hover:shadow-xl transition-all duration-300 border border-white/20 group"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center flex-shrink-0">
                        <technique.icon className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-neutral-800">{technique.name}</h4>
                          <motion.div
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                          </motion.div>
                        </div>
                        <p className="text-sm text-neutral-500 mt-1">{technique.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Program Milestones - Centered Underneath */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="mt-12 mx-auto max-w-3xl"
          >
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8 border border-primary-100">
              <div className="text-center mb-8">
                <h4 className="text-2xl font-bold text-neutral-800">
                  Program Milestones
                </h4>
                <p className="text-neutral-600 mt-2">
                  What you'll achieve by the end of the program
                </p>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center mx-auto mb-3 shadow-sm">
                      <milestone.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div className="text-2xl font-bold text-neutral-800 mb-1">{milestone.number}</div>
                    <div className="text-sm text-neutral-500 font-medium">{milestone.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-primary-100 to-primary-50 border border-primary-200 mb-6">
            <Clock className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Next batch starts February 1, 2025
            </span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
            >
              <span>Download Full Curriculum</span>
              <BookOpen className="w-5 h-5 ml-2" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary-200"
            >
              Book Consultation Call
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CurriculumSection;