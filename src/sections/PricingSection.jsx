// sections/PricingSection.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Calendar,
  Clock,
  Users,
  Award,
  CheckCircle,
  Zap,
  TrendingUp,
  Star,
  Shield,
  BookOpen,
  Video,
  Headphones,
  MessageCircle,
  ChevronRight,
  Sparkles
} from 'lucide-react';

const PricingSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const pricingRounds = [
    {
      round: 'Early Bird',
      deadline: 'Dec 21, 2025',
      interviews: 'January 2026',
      applicationFee: '₹ 500',
      courseFee: '₹ 24,999',
      discount: 'Save 40%',
      seats: 'Only 25 seats',
      color: 'from-emerald-500 to-green-500',
      highlight: true,
      features: [
        'Free speaking assessment',
        '2 extra 1:1 coaching sessions',
        'Lifetime access to resources',
        'Priority placement in small groups'
      ],
      note: 'Best value - 40% discount on total program fee. Limited to first 25 registrations.'
    },
    {
      round: 'Round 1',
      deadline: 'Feb 15, 2026',
      interviews: 'February - March 2026',
      applicationFee: '₹ 750',
      courseFee: '₹ 34,999',
      discount: 'Save 20%',
      seats: '30 seats available',
      color: 'from-blue-500 to-cyan-500',
      features: [
        'Free speaking assessment',
        '1 extra 1:1 coaching session',
        '12-month resource access',
        'Standard group placement'
      ],
      note: 'Seats typically 50% full by end of Round 1. Early application recommended.'
    },
    {
      round: 'Round 2',
      deadline: 'April 12, 2026',
      interviews: 'April - May 2026',
      applicationFee: '₹ 1,000',
      courseFee: '₹ 39,999',
      discount: 'Save 10%',
      seats: '20 seats remaining',
      color: 'from-violet-500 to-purple-500',
      features: [
        'Free speaking assessment',
        'Standard 1:1 sessions',
        '6-month resource access',
        'Standard group placement'
      ],
      note: 'Final discounted round. Regular pricing applies from Round 3 onward.'
    },
    {
      round: 'Round 3',
      deadline: 'June 7, 2026',
      interviews: 'June 2026',
      applicationFee: '₹ 1,500',
      courseFee: '₹ 44,999',
      discount: 'Regular Price',
      seats: 'Limited availability',
      color: 'from-amber-500 to-orange-500',
      features: [
        'Free speaking assessment',
        'Standard 1:1 sessions',
        '3-month resource access',
        'Based on availability'
      ],
      note: 'Final round closes immediately after seats are filled. Typically 80% full by Round 3.'
    }
  ];

  const includedFeatures = [
    { icon: Video, text: '60+ Live Interactive Sessions', color: 'text-blue-600', bg: 'bg-blue-100' },
    { icon: Headphones, text: 'Unlimited Listening Practice', color: 'text-violet-600', bg: 'bg-violet-100' },
    { icon: MessageCircle, text: 'Daily Conversation Practice', color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { icon: BookOpen, text: 'Comprehensive Study Materials', color: 'text-amber-600', bg: 'bg-amber-100' },
    { icon: Users, text: 'Small Group Sessions (Max 8)', color: 'text-rose-600', bg: 'bg-rose-100' },
    { icon: Award, text: 'Certification & Assessment', color: 'text-indigo-600', bg: 'bg-indigo-100' }
  ];

  const paymentOptions = [
    { plan: 'Full Payment', discount: 'Save 10%', total: '₹ 22,499', perMonth: 'One-time payment' },
    { plan: '3-Month Installment', discount: 'Save 5%', total: '₹ 35,999', perMonth: '₹ 11,999/month' },
    { plan: '6-Month Installment', discount: 'No discount', total: '₹ 44,999', perMonth: '₹ 7,499/month' }
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/5 to-indigo-50/5">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, #0ea5e9 1px, transparent 1px),
                             linear-gradient(to bottom, #0ea5e9 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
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
            <Calendar className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Limited Time Offers
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
            Key Dates & <span className="text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">Pricing</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Choose your enrollment round for our 6-month online English fluency program. 
            Early registration offers significant savings and exclusive benefits.
          </p>
        </motion.div>

        {/* Main Pricing Table */}
        <div ref={ref} className="mb-16 overflow-hidden">
          {/* Table Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="hidden lg:grid grid-cols-6 gap-4 mb-4"
          >
            <div className="col-span-1">
              <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Rounds</h3>
            </div>
            <div className="col-span-1">
              <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Deadlines</h3>
            </div>
            <div className="col-span-1">
              <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Interviews</h3>
            </div>
            <div className="col-span-1">
              <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Application Fee</h3>
            </div>
            <div className="col-span-2">
              <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">6-Month Program Fee</h3>
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="space-y-6">
            {pricingRounds.map((round, index) => (
              <motion.div
                key={round.round}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                  round.highlight ? 'border-emerald-500' : 'border-white/20'
                } relative group`}
              >
                {/* Highlight Badge */}
                {round.highlight && (
                  <motion.div
                    initial={{ rotate: -45, y: -40, x: -40 }}
                    animate={inView ? { rotate: -45, y: 0, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                    className="absolute top-6 left-6 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-2 -rotate-45 -translate-x-8 -translate-y-8 z-10"
                  >
                    <span className="text-sm font-bold">RECOMMENDED</span>
                  </motion.div>
                )}

                <div className="p-6 lg:p-8">
                  {/* Mobile Header */}
                  <div className="lg:hidden mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-neutral-800">{round.round}</h3>
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-emerald-100 to-green-100 border border-emerald-200 mt-2">
                          <Zap className="w-3 h-3 text-emerald-600 mr-1" />
                          <span className="text-sm font-medium text-emerald-700">{round.discount}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-neutral-800">{round.courseFee}</div>
                        <div className="text-sm text-neutral-500">6-month program</div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Grid */}
                  <div className="grid lg:grid-cols-6 gap-4 items-center">
                    {/* Round */}
                    <div className="col-span-1">
                      <div className="flex items-center space-x-4">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${round.color} flex items-center justify-center flex-shrink-0`}
                        >
                          <span className="text-white font-bold text-lg">{index + 1}</span>
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-bold text-neutral-800">{round.round}</h3>
                          <div className="flex items-center mt-1">
                            <Users className="w-4 h-4 text-neutral-400 mr-1" />
                            <span className="text-sm text-neutral-500">{round.seats}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Deadline */}
                    <div className="col-span-1">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-neutral-800">{round.deadline}</div>
                          <div className="text-sm text-neutral-500">Deadline</div>
                        </div>
                      </div>
                    </div>

                    {/* Interviews */}
                    <div className="col-span-1">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center">
                          <MessageCircle className="w-5 h-5 text-violet-600" />
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-neutral-800">{round.interviews}</div>
                          <div className="text-sm text-neutral-500">Interviews</div>
                        </div>
                      </div>
                    </div>

                    {/* Application Fee */}
                    <div className="col-span-1">
                      <div className="bg-neutral-50 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-neutral-800">{round.applicationFee}</div>
                        <div className="text-sm text-neutral-500">Application Fee</div>
                      </div>
                    </div>

                    {/* Course Fee */}
                    <div className="col-span-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-3xl lg:text-4xl font-bold text-neutral-800">{round.courseFee}</div>
                          <div className="flex items-center space-x-2 mt-2">
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-primary-100 to-primary-50 border border-primary-200">
                              <Clock className="w-3 h-3 text-primary-600 mr-1" />
                              <span className="text-sm font-medium text-primary-700">6 Months</span>
                            </div>
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-secondary-100 to-secondary-50 border border-secondary-200">
                              <TrendingUp className="w-3 h-3 text-secondary-600 mr-1" />
                              <span className="text-sm font-medium text-secondary-700">{round.discount}</span>
                            </div>
                          </div>
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 ${
                            round.highlight
                              ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white'
                              : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                          }`}
                        >
                          Apply Now
                          <ChevronRight className="w-4 h-4 ml-2 inline" />
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Features & Note */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 pt-6 border-t border-neutral-100"
                  >
                    <div className="grid lg:grid-cols-2 gap-6">
                      {/* Features */}
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                          Included Features
                        </h4>
                        <div className="space-y-2">
                          {round.features.map((feature, featureIndex) => (
                            <motion.div
                              key={feature}
                              initial={{ opacity: 0, x: -10 }}
                              animate={inView ? { opacity: 1, x: 0 } : {}}
                              transition={{ delay: 0.4 + index * 0.1 + featureIndex * 0.05 }}
                              className="flex items-center space-x-2"
                            >
                              <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                              <span className="text-sm text-neutral-700">{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Note */}
                      <div className="bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-xl p-4">
                        <div className="flex items-start space-x-3">
                          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm text-neutral-700">{round.note}</p>
                            {round.highlight && (
                              <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-bold mt-2"
                              >
                                <Star className="w-3 h-3 mr-1" />
                                Most Popular Choice
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Included Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl lg:text-3xl font-bold text-neutral-800 mb-8 text-center">
            What's Included in Every Plan
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {includedFeatures.map((feature, index) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -3 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h4 className="font-bold text-neutral-800">{feature.text}</h4>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Payment Options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-3xl p-8 border border-primary-100"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-neutral-800 mb-4">
              Flexible Payment Options
            </h3>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Choose a payment plan that works best for you. Early payment discounts available.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {paymentOptions.map((option, index) => (
              <motion.div
                key={option.plan}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                  index === 0 ? 'border-emerald-500' : 'border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold text-neutral-800">{option.plan}</h4>
                  {option.discount !== 'No discount' && (
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 text-sm font-medium">
                      {option.discount}
                    </span>
                  )}
                </div>
                
                <div className="mb-6">
                  <div className="text-3xl font-bold text-neutral-800 mb-2">{option.total}</div>
                  <div className="text-sm text-neutral-500">{option.perMonth}</div>
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    'No cost EMI options available',
                    'Secure payment gateway',
                    'Instant enrollment confirmation'
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm text-neutral-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-xl font-bold ${
                    index === 0
                      ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white'
                      : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                  }`}
                >
                  Choose {option.plan}
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-neutral-500">
              *All prices are inclusive of GST. Application fee is non-refundable but adjustable against program fee.
              Scholarships available for meritorious students.
            </p>
          </motion.div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-primary-100 to-primary-50 border border-primary-200 mb-6">
            <Clock className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Early Bird Round closes December 21, 2025
            </span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
            >
              <span>Apply Now & Save 40%</span>
              <Zap className="w-5 h-5 ml-2" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary-200"
            >
              Download Fee Structure
            </motion.button>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-neutral-500 text-sm mt-6"
          >
            Need help deciding? <a href="#" className="text-primary-600 font-medium hover:underline">Schedule a free counseling session</a>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;