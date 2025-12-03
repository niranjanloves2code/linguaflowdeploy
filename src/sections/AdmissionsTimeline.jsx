// sections/AdmissionsTimeline.jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import {
  FileText,
  Upload,
  Users,
  MessageCircle,
  CheckCircle,
  Clock,
  Award,
  ChevronRight,
  Star,
  Target,
  Brain,
  TrendingUp,
  Sparkles,
  Zap
} from 'lucide-react';

const AdmissionsTimeline = () => {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const steps = [
    {
      number: '01',
      icon: FileText,
      title: 'Take the English Assessment Test (EAT)',
      description: 'Our comprehensive assessment evaluates your current English proficiency across speaking, listening, reading, and writing. Designed to identify your starting level and learning needs.',
      details: [
        'Speaking: Pronunciation & fluency',
        'Listening: Comprehension skills',
        'Reading: Vocabulary & understanding',
        'Writing: Grammar & structure'
      ],
      color: 'from-blue-500 to-cyan-500',
      duration: '45 minutes',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      delay: 0.2
    },
    {
      number: '02',
      icon: Upload,
      title: 'Submit Your Application',
      description: 'Complete your profile with educational background, language goals, and availability. Upload any previous English learning certificates or test scores if available.',
      details: [
        'Personal information & goals',
        'Educational background',
        'Availability schedule',
        'Previous learning experience'
      ],
      color: 'from-violet-500 to-purple-500',
      duration: '15 minutes',
      iconColor: 'text-violet-600',
      bgColor: 'bg-violet-50',
      delay: 0.3
    },
    {
      number: '03',
      icon: Users,
      title: 'Interview with Admissions Panel',
      description: 'Shortlisted candidates have a personalized conversation with our language experts. We assess your motivation, learning style, and commitment to the program.',
      details: [
        'One-on-one conversation',
        'Learning style assessment',
        'Goal alignment review',
        'Program expectations'
      ],
      color: 'from-emerald-500 to-green-500',
      duration: '30 minutes',
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      delay: 0.4
    },
    {
      number: '04',
      icon: CheckCircle,
      title: 'Receive Your Placement',
      description: 'Get your personalized learning path and program placement. Successful candidates receive detailed feedback and their customized curriculum plan.',
      details: [
        'Detailed proficiency report',
        'Personalized learning path',
        'Class schedule & timing',
        'Next steps & preparation'
      ],
      color: 'from-amber-500 to-orange-500',
      duration: 'Within 5 working days',
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      delay: 0.5
    }
  ];

  const testimonials = [
    {
      quote: "The assessment was incredibly thorough. It identified exactly where I needed improvement.",
      author: "Priya Sharma",
      role: "Software Engineer, placed in Advanced Business English",
      rating: 5
    },
    {
      quote: "The interview felt like a conversation, not an interrogation. Very welcoming process!",
      author: "Rahul Verma",
      role: "MBA Student, placed in Professional Communication",
      rating: 5
    }
  ];

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [inView, steps.length]);

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/10 to-indigo-50/10">
        {/* Animated Lines */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                x: [0, 100, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              className="absolute h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent"
              style={{
                top: `${(i * 10) % 100}%`,
                left: '-100%',
                right: '-100%',
              }}
            />
          ))}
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
            <Target className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Simple Admissions Process
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
            A Step-by-Step <span className="text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">Guide</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Our streamlined admissions process ensures we match you with the perfect 
            learning path for your English fluency journey.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div ref={ref} className="relative">
          {/* Progress Line */}
          <div className="hidden lg:block absolute left-0 right-0 top-24 h-1 bg-gradient-to-r from-blue-500 via-violet-500 via-emerald-500 to-amber-500 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 2, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-blue-500 via-violet-500 via-emerald-500 to-amber-500 rounded-full relative"
            >
              {/* Progress Dots */}
              {steps.map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.2 }}
                  className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-4 border-white ${
                    activeStep >= index ? 'bg-primary-600' : 'bg-white'
                  }`}
                  style={{
                    left: `${(index / (steps.length - 1)) * 100}%`,
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Steps Grid */}
          <div className="grid lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                ref={index === 0 ? containerRef : null}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: step.delay, duration: 0.6 }}
                onMouseEnter={() => setActiveStep(index)}
                className="relative group"
              >
                {/* Step Card */}
                <div className={`${step.bgColor} rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20 h-full relative overflow-hidden`}>
                  {/* Animated Background */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={activeStep === index ? { opacity: 0.1 } : { opacity: 0 }}
                    className={`absolute inset-0 bg-gradient-to-br ${step.color}`}
                  />

                  {/* Step Number */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: step.delay + 0.1, type: "spring" }}
                    className="absolute top-6 right-6"
                  >
                    <div className="text-6xl font-black text-white/10">{step.number}</div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-2xl font-bold text-neutral-800">{step.number}</div>
                    </div>
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={inView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: step.delay + 0.2, type: "spring", stiffness: 200 }}
                    className="mb-6"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg relative`}>
                      <step.icon className="w-8 h-8 text-white" />
                      
                      {/* Animated Ring */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          delay: index * 0.2
                        }}
                        className="absolute inset-0 border-2 border-white/30 rounded-2xl"
                      />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="relative z-10">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: step.delay + 0.3 }}
                      className="flex items-center justify-between mb-4"
                    >
                      <h3 className="text-xl font-bold text-neutral-800">{step.title}</h3>
                      <motion.div
                        animate={activeStep === index ? { rotate: 360 } : { rotate: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <ChevronRight className={`w-5 h-5 ${step.iconColor}`} />
                      </motion.div>
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: step.delay + 0.4 }}
                      className="text-neutral-600 mb-6"
                    >
                      {step.description}
                    </motion.p>

                    {/* Details List */}
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={activeStep === index ? { opacity: 1, height: 'auto' } : {}}
                      transition={{ duration: 0.3 }}
                      className="space-y-2 mb-6"
                    >
                      {step.details.map((detail, detailIndex) => (
                        <motion.div
                          key={detail}
                          initial={{ opacity: 0, x: -10 }}
                          animate={activeStep === index ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: detailIndex * 0.1 }}
                          className="flex items-start space-x-2"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                          <span className="text-sm text-neutral-700">{detail}</span>
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* Duration Badge */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: step.delay + 0.6 }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-neutral-400" />
                        <span className="text-sm text-neutral-500">{step.duration}</span>
                      </div>
                      
                      <motion.div
                        animate={activeStep === index ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <Sparkles className="w-4 h-4 text-yellow-500" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Connecting Arrow (Mobile) */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                      <motion.div
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <ChevronRight className="w-8 h-8 text-primary-400 rotate-90" />
                      </motion.div>
                    </div>
                  )}
                </div>

                {/* Floating Elements */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={activeStep === index ? { opacity: 0.5, scale: 1 } : {}}
                    transition={{ delay: i * 0.1 }}
                    className="absolute w-2 h-2 bg-primary-400 rounded-full"
                    style={{
                      top: `${20 + i * 10}%`,
                      right: `${10 + i * 15}%`,
                    }}
                  />
                ))}
              </motion.div>
            ))}
          </div>

          {/* Timeline Indicator (Mobile) */}
          <div className="lg:hidden mt-12">
            <div className="flex items-center justify-between mb-8">
              {steps.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                    activeStep === index
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                      : 'bg-white text-neutral-400 border-2 border-neutral-200'
                  }`}
                >
                  {index + 1}
                </motion.button>
              ))}
            </div>
            <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-gradient-to-r from-blue-500 via-violet-500 via-emerald-500 to-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-2xl lg:text-3xl font-bold text-neutral-800 mb-8 text-center">
            What Our Students Say About the Process
          </h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-8 shadow-xl border border-white/20"
              >
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500 mr-1" />
                  ))}
                </div>
                <p className="text-lg text-neutral-700 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mr-4">
                    <span className="text-white font-bold">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-neutral-800">{testimonial.author}</div>
                    <div className="text-sm text-neutral-500">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden"
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -100, 0],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: Math.random() * 8 + 8,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
                className="absolute w-4 h-4 bg-white/20 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h3>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Begin with our free English assessment test and discover your 
              personalized learning path today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
              >
                <span>Start Free Assessment</span>
                <Brain className="w-5 h-5 ml-2" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Schedule Consultation
              </motion.button>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-primary-200 text-sm mt-6"
            >
              No cost • No commitment • Results in 24 hours
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdmissionsTimeline;