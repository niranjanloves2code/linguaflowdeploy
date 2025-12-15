import { motion } from 'framer-motion';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import TestimonialSection from './sections/TestimonialSection';
import ProgramDetails from './sections/ProgramDetails';
import TrainingProcess from './sections/TrainingProcess';
import CurriculumSection from './sections/CurriculumSection';
// import AdmissionsTimeline from './sections/AdmissionsTimeline';
import PricingSection from './sections/PricingSection';
// import FinancingSection from './sections/FinancingSection';
import Footer from './sections/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Navigation />
        <HeroSection />
        <TestimonialSection />
        <ProgramDetails />
        <TrainingProcess />
        <CurriculumSection />
        {/* <AdmissionsTimeline /> */}
        <PricingSection />
        {/* <FinancingSection /> */}
        <Footer />
      </motion.div>
    </div>
  );
};

export default HomePage;