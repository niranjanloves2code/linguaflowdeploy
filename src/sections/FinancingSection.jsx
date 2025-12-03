// sections/FinancingSection.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  CreditCard,
  Shield,
  TrendingUp,
  Clock,
  CheckCircle,
  Zap,
  DollarSign,
  Calendar,
  Users,
  Award,
  Sparkles,
  ChevronRight
} from 'lucide-react';

const FinancingSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const financingOptions = [
    {
      icon: CreditCard,
      title: 'No-Cost EMI',
      description: 'Pay in easy monthly installments with 0% interest',
      features: ['3-12 month tenure', 'No hidden charges', 'Instant approval'],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      delay: 0.2
    },
    {
      icon: TrendingUp,
      title: 'Education Loans',
      description: 'Partner banks offering competitive rates for students',
      features: ['Up to 100% financing', '5-year repayment', 'Low interest rates'],
      color: 'from-emerald-500 to-green-500',
      bgColor: 'bg-emerald-50',
      delay: 0.3
    },
    {
      icon: Clock,
      title: 'Flexible Payment Plans',
      description: 'Customize your payment schedule as per your convenience',
      features: ['Multiple payment dates', 'Partial payments', 'Extension options'],
      color: 'from-violet-500 to-purple-500',
      bgColor: 'bg-violet-50',
      delay: 0.4
    },
    {
      icon: Award,
      title: 'Merit Scholarships',
      description: 'Financial aid for exceptional candidates',
      features: ['Up to 50% tuition waiver', 'Performance-based', 'Early bird specials'],
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
      delay: 0.5
    }
  ];

  const loanPartners = [
    { name: 'HDFC Credila', logo: 'HC', color: 'from-blue-600 to-blue-800' },
    { name: 'Avanse', logo: 'AV', color: 'from-emerald-600 to-emerald-800' },
    { name: 'Propelled', logo: 'PR', color: 'from-violet-600 to-violet-800' },
    { name: 'ICICI Bank', logo: 'IC', color: 'from-cyan-600 to-cyan-800' }
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/10 to-indigo-50/10">
        {/* Animated Circles */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              className="absolute rounded-full bg-gradient-to-r from-primary-400 to-primary-600"
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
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
            <DollarSign className="w-4 h-4 text-primary-600 mr-2" />
            <span className="text-sm font-medium text-primary-700">
              Flexible Financing Options
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
            Invest in Your <span className="text-transparent bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text">Future</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            We offer various financing options designed with flexibility in mind, 
            allowing you to focus on mastering English without financial stress.
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-3xl p-8 shadow-xl border border-white/20">
              <div className="flex items-start space-x-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-neutral-800 mb-3">
                    Stress-Free Education Financing
                  </h3>
                  <p className="text-neutral-600">
                    Once offered a seat, you gain access to our loan partners for flexible 
                    financing options, covering up to 100% of your tuition fees with 
                    convenient repayment terms.
                  </p>
                </div>
              </div>

              {/* Key Benefits */}
              <div className="space-y-4">
                {[
                  'No upfront payment required for eligible candidates',
                  'EMI options starting from ₹2,499/month',
                  'Loan approval within 48 hours for pre-approved students',
                  'Scholarships for women, educators, and early applicants'
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              {/* Loan Partners */}
              <div className="mt-8 pt-8 border-t border-neutral-100">
                <h4 className="text-lg font-bold text-neutral-800 mb-4">
                  Trusted Loan Partners
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {loanPartners.map((partner, index) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      whileHover={{ y: -3 }}
                      className="text-center"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${partner.color} flex items-center justify-center mx-auto mb-2`}>
                        <span className="text-white font-bold">{partner.logo}</span>
                      </div>
                      <div className="text-sm font-medium text-neutral-700">{partner.name}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Financing Options */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              {financingOptions.map((option, index) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: option.delay }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`${option.bgColor} rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 group`}
                >
                  <div className="flex items-start space-x-4">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <option.icon className="w-7 h-7 text-white" />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-neutral-800 mb-2">
                            {option.title}
                          </h3>
                          <p className="text-neutral-600 mb-4">
                            {option.description}
                          </p>
                        </div>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <ChevronRight className="w-5 h-5 text-primary-600" />
                        </motion.div>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2">
                        {option.features.map((feature, featureIndex) => (
                          <motion.span
                            key={feature}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: option.delay + 0.1 + featureIndex * 0.05 }}
                            className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 text-sm text-neutral-700"
                          >
                            <Zap className="w-3 h-3 text-primary-500 mr-1" />
                            {feature}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-8 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-6 text-white relative overflow-hidden"
            >
              {/* Animated Background */}
              <div className="absolute inset-0">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: Math.random() * 5 + 5,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                    className="absolute w-4 h-4 bg-white/10 rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3">
                  Need Help Deciding?
                </h3>
                <p className="text-primary-100 mb-4">
                  Our financial advisors can help you choose the best option for your situation.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-white text-primary-700 font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  Book Free Financial Consultation
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FinancingSection;