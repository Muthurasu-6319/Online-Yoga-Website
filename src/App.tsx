import React, { useState } from 'react';
import { Language, YogaClass, PricingPlan } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ClassList } from './components/ClassList';
import { ScheduleSection } from './components/ScheduleSection';
import { BreathingWidget } from './components/BreathingWidget';
import { PricingSection } from './components/PricingSection';
import { InstructorSection } from './components/InstructorSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { PaymentModal } from './components/PaymentModal';
import { TrialBookingModal } from './components/TrialBookingModal';
import { WhatsAppModal } from './components/WhatsAppModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  // Modals state
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isTrialOpen, setIsTrialOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  // Selected contexts
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(undefined);
  const [selectedPlanId, setSelectedPlanId] = useState<string | undefined>(undefined);
  const [trialClassTarget, setTrialClassTarget] = useState<YogaClass | null>(null);

  // Modal Handlers
  const handleOpenPayment = (classId?: string, planId?: string) => {
    setSelectedClassId(classId);
    setSelectedPlanId(planId);
    setIsPaymentOpen(true);
  };

  const handleEnrollClass = (yogaClass: YogaClass) => {
    setSelectedClassId(yogaClass.id);
    setSelectedPlanId('plan-monthly');
    setIsPaymentOpen(true);
  };

  const handleSelectPricingPlan = (plan: PricingPlan) => {
    setSelectedPlanId(plan.id);
    setIsPaymentOpen(true);
  };

  const handleBookTrial = (yogaClass?: YogaClass) => {
    if (yogaClass) {
      setTrialClassTarget(yogaClass);
    } else {
      setTrialClassTarget(null);
    }
    setIsTrialOpen(true);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#F5F5F0] text-[#2D2D2A] ${lang === 'ta' ? 'font-tamil' : 'font-sans'}`}>
      
      {/* Navigation Bar */}
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        onOpenTrialModal={() => handleBookTrial()}
        onOpenWhatsAppModal={() => setIsWhatsAppOpen(true)}
        onOpenPaymentModal={() => handleOpenPayment()}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          lang={lang}
          onOpenTrialModal={() => handleBookTrial()}
          onOpenWhatsAppModal={() => setIsWhatsAppOpen(true)}
          onOpenPaymentModal={() => handleOpenPayment()}
        />

        {/* Live Classes Catalog */}
        <ClassList
          lang={lang}
          onEnrollClass={handleEnrollClass}
          onBookTrialClass={handleBookTrial}
        />

        {/* Weekly Live Schedule Timetable */}
        <ScheduleSection
          lang={lang}
          onOpenPaymentModal={(classId) => handleOpenPayment(classId)}
        />

        {/* Guided Pranayama & Breathing Chamber */}
        <BreathingWidget lang={lang} />

        {/* Membership & Pricing Plans */}
        <PricingSection
          lang={lang}
          onSelectPlan={handleSelectPricingPlan}
        />

        {/* Certified Instructors & Physicians */}
        <InstructorSection lang={lang} />

        {/* Real Student Testimonials & Results */}
        <TestimonialsSection lang={lang} />

        {/* Frequently Asked Questions */}
        <FAQSection lang={lang} />
      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        onOpenTrialModal={() => handleBookTrial()}
        onOpenWhatsAppModal={() => setIsWhatsAppOpen(true)}
        onOpenPaymentModal={() => handleOpenPayment()}
      />

      {/* Floating Sticky WhatsApp Bubble */}
      <WhatsAppFloat
        lang={lang}
        onOpenModal={() => setIsWhatsAppOpen(true)}
      />

      {/* Checkout & Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        lang={lang}
        initialClassId={selectedClassId}
        initialPlanId={selectedPlanId}
      />

      {/* Free Trial Pass Booking Modal */}
      <TrialBookingModal
        isOpen={isTrialOpen}
        onClose={() => setIsTrialOpen(false)}
        lang={lang}
        preselectedClass={trialClassTarget}
      />

      {/* Dedicated WhatsApp Direct Query Modal */}
      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        lang={lang}
      />

    </div>
  );
}
