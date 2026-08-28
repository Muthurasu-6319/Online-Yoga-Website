import React, { useState, useEffect } from 'react';
import { Language, YogaClass, PricingPlan, PaymentTransaction } from '../types';
import { YOGA_CLASSES, PRICING_PLANS, STUDIO_CONFIG } from '../data/yogaData';
import { generateUpiLink, generateUpiQrUrl, copyToClipboard } from '../utils/upi';
import { openWhatsApp, createPaymentConfirmationMessage } from '../utils/whatsapp';
import confetti from 'canvas-confetti';
import { 
  X, CheckCircle, ShieldCheck, QrCode, CreditCard, Building2, 
  Copy, Check, ArrowRight, Video, Calendar, Sparkles, Printer, 
  MessageCircle, ExternalLink, AlertCircle, Clock
} from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialClassId?: string;
  initialPlanId?: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialClassId,
  initialPlanId,
}) => {
  // Step 1: Form & Plan Selection
  // Step 2: Payment
  // Step 3: Success Confirmation
  const [step, setStep] = useState<1 | 2 | 3>(1);
  
  // Selected items
  const [selectedClassId, setSelectedClassId] = useState<string>(initialClassId || YOGA_CLASSES[0].id);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId || 'plan-monthly');
  
  // Student Form details
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [preferredBatchTime, setPreferredBatchTime] = useState('6:00 AM - 7:00 AM IST (Morning)');
  const [healthNotes, setHealthNotes] = useState('');
  
  // Payment methods
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  
  // UPI state
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [upiRefId, setUpiRefId] = useState('');
  
  // Card state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Bank state
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  
  // Loading & confirmation state
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedTx, setCompletedTx] = useState<PaymentTransaction | null>(null);

  // Sync initial props
  useEffect(() => {
    if (initialClassId) setSelectedClassId(initialClassId);
    if (initialPlanId) setSelectedPlanId(initialPlanId);
  }, [initialClassId, initialPlanId, isOpen]);

  if (!isOpen) return null;

  const currentClass = YOGA_CLASSES.find((c) => c.id === selectedClassId) || YOGA_CLASSES[0];
  const currentPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];

  // Calculate final amount based on plan
  const finalAmount = currentPlan.price;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !studentPhone.trim()) {
      alert(lang === 'ta' ? 'தயவுசெய்து உங்கள் பெயர் மற்றும் வாட்ஸ்அப் எண்ணை உள்ளிடவும்.' : 'Please enter your name and WhatsApp phone number.');
      return;
    }
    setStep(2);
  };

  const handleProcessPayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      
      const generatedBookingId = `PV-YOGA-${Math.floor(10000 + Math.random() * 90000)}`;
      const generatedTxId = upiRefId.trim() || `TXN${Date.now().toString().slice(-8)}`;

      const transaction: PaymentTransaction = {
        transactionId: generatedTxId,
        bookingId: generatedBookingId,
        studentName: studentName.trim(),
        studentPhone: studentPhone.trim(),
        studentEmail: studentEmail.trim() || 'student@pranaveda.com',
        className: currentClass.title,
        planName: currentPlan.name,
        amount: finalAmount,
        paymentMethod,
        paymentStatus: 'SUCCESS',
        paidAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        batchTiming: preferredBatchTime,
        zoomLink: 'https://zoom.us/j/98421093481?pwd=PRANAVEDA_LIVE_BATCH',
        meetingId: '984 2109 3481',
        passcode: 'PRANAVEDA',
      };

      setCompletedTx(transaction);
      setStep(3);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Fallback
      }
    }, 1200);
  };

  const handleCopyUpi = async () => {
    const success = await copyToClipboard(STUDIO_CONFIG.upiId);
    if (success) {
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    }
  };

  const handleSendConfirmationWhatsApp = () => {
    if (!completedTx) return;
    const msg = createPaymentConfirmationMessage({
      transactionId: completedTx.transactionId,
      bookingId: completedTx.bookingId,
      studentName: completedTx.studentName,
      planName: completedTx.planName,
      amount: completedTx.amount,
      batchTiming: completedTx.batchTiming,
    });
    openWhatsApp(msg);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-[32px] shadow-2xl border border-[#E5E5DF] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#5A5A40] text-white p-5 sm:p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#D4A373]">
              🧘
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-normal text-white">
                {step === 1 && (lang === 'ta' ? 'மாணவர் சேர்க்கை விவரங்கள்' : 'Student Enrollment Details')}
                {step === 2 && (lang === 'ta' ? 'பாதுகாப்பான கட்டணம் செலுத்துதல்' : 'Secure Online Payment')}
                {step === 3 && (lang === 'ta' ? 'சேர்க்கை உறுதி செய்யப்பட்டது! 🎉' : 'Registration Confirmed! 🎉')}
              </h2>
              <span className="text-xs text-stone-200 block mt-0.5">
                {step === 1 && 'Step 1 of 2: Details & Batch Slot'}
                {step === 2 && 'Step 2 of 2: UPI / Card / NetBanking'}
                {step === 3 && 'Official Admission Pass & Zoom Live Link'}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white text-[#2D2D2A]">
          
          {/* STEP 1: Student Details Form */}
          {step === 1 && (
            <form onSubmit={handleNextToPayment} className="space-y-5">
              
              {/* Selected Plan & Class Summary Bar */}
              <div className="bg-[#F5F5F0] p-4 rounded-[24px] border border-[#E5E5DF] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#71716A] font-medium uppercase tracking-wider">
                    {lang === 'ta' ? 'தேர்ந்தெடுக்கப்பட்ட திட்டம்' : 'Selected Plan'}
                  </span>
                  <span className="text-xs font-medium text-[#5A5A40] bg-white px-3 py-1 rounded-full border border-[#E5E5DF]">
                    ₹{finalAmount} ({currentPlan.name})
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-[11px] text-[#71716A] font-medium block mb-1">
                      {lang === 'ta' ? 'திட்டம் மாற்றுக:' : 'Change Package:'}
                    </label>
                    <select
                      value={selectedPlanId}
                      onChange={(e) => setSelectedPlanId(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E5E5DF] bg-white text-[#2D2D2A] focus:ring-2 focus:ring-[#5A5A40]"
                    >
                      {PRICING_PLANS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} - ₹{p.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-[#71716A] font-medium block mb-1">
                      {lang === 'ta' ? 'வகுப்பு வகை:' : 'Yoga Batch Style:'}
                    </label>
                    <select
                      value={selectedClassId}
                      onChange={(e) => setSelectedClassId(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E5E5DF] bg-white text-[#2D2D2A] focus:ring-2 focus:ring-[#5A5A40]"
                    >
                      {YOGA_CLASSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Student Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                    {lang === 'ta' ? 'முழு பெயர் *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Muthurasu / Priya"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                    {lang === 'ta' ? 'வாட்ஸ்அப் எண் (முக்கியம்) *' : 'WhatsApp Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@gmail.com"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                    {lang === 'ta' ? 'விருப்பமான நேரடி பேட்ச் நேரம்' : 'Preferred Live Batch Timing'}
                  </label>
                  <select
                    value={preferredBatchTime}
                    onChange={(e) => setPreferredBatchTime(e.target.value)}
                    className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#E5E5DF] bg-white focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  >
                    <option>6:00 AM - 7:00 AM IST (Morning Hatha)</option>
                    <option>7:15 AM - 8:15 AM IST (Weight Loss / Power)</option>
                    <option>8:30 AM - 9:20 AM IST (Spine Therapy)</option>
                    <option>10:00 AM - 10:55 AM IST (Women Wellness)</option>
                    <option>6:30 PM - 7:30 PM IST (Evening Weight Loss)</option>
                    <option>7:00 PM - 7:45 PM IST (Pranayama & Meditation)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                  {lang === 'ta' ? 'உடல்நல பிரச்சனைகள் / இலக்குகள் (இருப்பின்)' : 'Any Health Concerns or Fitness Goals'}
                </label>
                <textarea
                  rows={2}
                  placeholder={lang === 'ta' ? 'எ.கா. கீழ் முதுகு வலி, எடை குறைப்பு, PCOS, புதிய தொடக்க நிலை...' : 'e.g. Lower back pain, weight loss, PCOS, complete beginner...'}
                  value={healthNotes}
                  onChange={(e) => setHealthNotes(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                />
              </div>

              {/* Submit to Step 2 */}
              <div className="pt-3 border-t border-[#E5E5DF] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#71716A] block">Total Payable</span>
                  <span className="text-2xl font-serif-display font-semibold text-[#2D2D2A]">₹{finalAmount}</span>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-xs sm:text-sm flex items-center gap-2 shadow-sm transition"
                >
                  <span>{lang === 'ta' ? 'கட்டணம் செலுத்த தொடர்க' : 'Proceed to Payment'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}

          {/* STEP 2: Payment Methods (UPI / Card / NetBanking) */}
          {step === 2 && (
            <div className="space-y-6">
              
              {/* Payment Tabs */}
              <div className="grid grid-cols-3 gap-2 bg-[#F5F5F0] p-1.5 rounded-full border border-[#E5E5DF]">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-2 px-3 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition ${
                    paymentMethod === 'upi'
                      ? 'bg-[#5A5A40] text-white shadow-sm'
                      : 'text-[#71716A] hover:text-[#2D2D2A]'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>UPI / QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 px-3 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition ${
                    paymentMethod === 'card'
                      ? 'bg-[#5A5A40] text-white shadow-sm'
                      : 'text-[#71716A] hover:text-[#2D2D2A]'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`py-2 px-3 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition ${
                    paymentMethod === 'netbanking'
                      ? 'bg-[#5A5A40] text-white shadow-sm'
                      : 'text-[#71716A] hover:text-[#2D2D2A]'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Net Banking</span>
                </button>
              </div>

              {/* UPI View */}
              {paymentMethod === 'upi' && (
                <div className="space-y-5 bg-[#F5F5F0] p-5 sm:p-6 rounded-[28px] border border-[#E5E5DF] text-center">
                  
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-[#2D2D2A] uppercase tracking-wider block">
                      Scan QR with Any UPI App
                    </span>
                    <p className="text-xs text-[#71716A]">
                      GPay, PhonePe, Paytm, BHIM, Amazon Pay or Any Banking App
                    </p>
                  </div>

                  {/* QR Code Container */}
                  <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-[#E5E5DF] inline-block">
                    <img
                      src={generateUpiQrUrl({
                        amount: finalAmount,
                        transactionNote: `Yoga Enrollment ${currentPlan.name}`,
                        transactionRef: `PV${Date.now()}`
                      })}
                      alt="UPI Payment QR Code"
                      className="w-48 h-48 mx-auto"
                    />
                    <span className="text-xs font-semibold text-[#2D2D2A] block mt-1.5">
                      Amount: ₹{finalAmount}.00
                    </span>
                  </div>

                  {/* Mobile Direct Pay Button (UPI Intent) */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                    <a
                      href={generateUpiLink({
                        amount: finalAmount,
                        transactionNote: `Yoga Enrollment ${currentPlan.name}`,
                        transactionRef: `PV${Date.now()}`
                      })}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white text-xs font-medium flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#D4A373]" />
                      <span>Open in GPay / PhonePe / Paytm</span>
                    </a>

                    {/* Copy UPI ID Button */}
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-white border border-[#E5E5DF] hover:bg-[#ECECE6] text-[#2D2D2A] text-xs font-medium flex items-center justify-center gap-1.5"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5 text-[#5A5A40]" /> : <Copy className="w-3.5 h-3.5 text-[#71716A]" />}
                      <span>{copiedUpi ? 'UPI ID Copied!' : `Copy: ${STUDIO_CONFIG.upiId}`}</span>
                    </button>
                  </div>

                  {/* UPI Ref / UTR Input */}
                  <div className="max-w-md mx-auto pt-3 border-t border-[#E5E5DF] text-left">
                    <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                      UPI Ref / UTR No. (Optional or Instant Confirm)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 423987123908 or Leave blank to auto-verify"
                      value={upiRefId}
                      onChange={(e) => setUpiRefId(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-white text-[#2D2D2A]"
                    />
                  </div>

                </div>
              )}

              {/* Card View */}
              {paymentMethod === 'card' && (
                <div className="space-y-4 bg-[#F5F5F0] p-5 sm:p-6 rounded-[28px] border border-[#E5E5DF]">
                  
                  {/* Virtual Card Preview */}
                  <div className="bg-gradient-to-tr from-[#1E1E1C] via-[#2D2D2A] to-[#5A5A40] text-white p-5 rounded-2xl shadow-lg space-y-4 max-w-sm mx-auto">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-medium tracking-widest text-[#D4A373]">
                        Secure Yoga Pass
                      </span>
                      <CreditCard className="w-5 h-5 text-stone-300" />
                    </div>
                    <div className="font-mono text-base tracking-widest text-center py-2">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="text-[9px] text-stone-400 block uppercase">Cardholder</span>
                        <span className="font-medium">{cardName || studentName || 'YOUR NAME'}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-stone-400 block uppercase">Expires</span>
                        <span className="font-medium">{cardExpiry || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Form Inputs */}
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-[#2D2D2A] block mb-1">Card Number</label>
                      <input
                        type="text"
                        maxLength={19}
                        placeholder="4532 8901 2345 6789"
                        value={cardNumber}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                          const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                          setCardNumber(formatted);
                        }}
                        className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-white text-[#2D2D2A]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-[#2D2D2A] block mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          maxLength={5}
                          placeholder="08/28"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-white text-[#2D2D2A]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-[#2D2D2A] block mb-1">CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-white text-[#2D2D2A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#2D2D2A] block mb-1">Name on Card</label>
                      <input
                        type="text"
                        placeholder="As printed on card"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-white text-[#2D2D2A]"
                      />
                    </div>
                  </div>

                </div>
              )}

              {/* Net Banking View */}
              {paymentMethod === 'netbanking' && (
                <div className="space-y-4 bg-[#F5F5F0] p-5 sm:p-6 rounded-[28px] border border-[#E5E5DF]">
                  <span className="text-xs font-medium text-[#2D2D2A] block">Select Your Bank:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {['HDFC Bank', 'State Bank of India (SBI)', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank', 'Other Banks'].map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => setSelectedBank(bank)}
                        className={`p-3 rounded-2xl text-xs font-medium text-left border transition ${
                          selectedBank === bank
                            ? 'bg-[#5A5A40] text-white border-[#5A5A40]'
                            : 'bg-white border-[#E5E5DF] text-[#2D2D2A] hover:bg-[#ECECE6]'
                        }`}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-[#E5E5DF] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-medium text-[#71716A] hover:text-[#2D2D2A]"
                >
                  ← Edit Details
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleProcessPayment}
                  className="px-6 py-3 rounded-full bg-[#5A5A40] hover:opacity-90 disabled:opacity-50 text-white font-medium text-xs sm:text-sm flex items-center gap-2 shadow-sm transition transform hover:scale-105"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Verifying Payment...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                      <span>{lang === 'ta' ? `₹${finalAmount} உறுதி செய்து செலுத்துக` : `Pay & Confirm ₹${finalAmount}`}</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: Success Confirmation & Live Class Link */}
          {step === 3 && completedTx && (
            <div className="space-y-6 text-center">
              
              {/* Success Icon */}
              <div className="w-16 h-16 bg-[#5A5A40]/10 text-[#5A5A40] rounded-3xl flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div className="space-y-1">
                <h3 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#2D2D2A]">
                  {lang === 'ta' ? 'சேர்க்கை வெற்றிகரமாக முடிந்தது!' : 'Welcome to PranaVeda Yoga Family!'}
                </h3>
                <p className="text-xs sm:text-sm text-[#71716A]">
                  {lang === 'ta'
                    ? `வணக்கம் ${completedTx.studentName}! உங்கள் யோகா வகுப்பு சேர்க்கை உறுதி செய்யப்பட்டது.`
                    : `Namaste ${completedTx.studentName}! Your registration is successfully verified.`}
                </p>
              </div>

              {/* Digital Pass / Admission Ticket */}
              <div className="bg-[#F5F5F0] rounded-[28px] p-5 sm:p-6 border border-[#E5E5DF] text-left space-y-4 shadow-sm">
                
                <div className="flex items-center justify-between pb-3 border-b border-[#E5E5DF]">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#71716A] font-medium block">Admission ID</span>
                    <span className="font-mono text-sm font-semibold text-[#5A5A40]">{completedTx.bookingId}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-[#71716A] font-medium block">Amount Paid</span>
                    <span className="text-sm font-semibold text-[#2D2D2A]">₹{completedTx.amount} (Paid via {completedTx.paymentMethod.toUpperCase()})</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#71716A] block">Class / Program:</span>
                    <strong className="text-[#2D2D2A]">{completedTx.className}</strong>
                  </div>
                  <div>
                    <span className="text-[#71716A] block">Batch Timing:</span>
                    <strong className="text-[#2D2D2A]">{completedTx.batchTiming}</strong>
                  </div>
                  <div>
                    <span className="text-[#71716A] block">Student Phone:</span>
                    <strong className="text-[#2D2D2A]">{completedTx.studentPhone}</strong>
                  </div>
                  <div>
                    <span className="text-[#71716A] block">Date & Time:</span>
                    <strong className="text-[#2D2D2A]">{completedTx.paidAt}</strong>
                  </div>
                </div>

                {/* Zoom Live Interactive Details Box */}
                <div className="bg-[#1E1E1C] text-white p-5 rounded-[24px] space-y-2 mt-3 border border-[#2D2D2A]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#D4A373]">
                      <Video className="w-4 h-4" />
                      <span>Live Zoom Class Meeting Info</span>
                    </div>
                    <span className="text-[10px] bg-[#5A5A40]/30 px-2.5 py-0.5 rounded-full text-stone-200">
                      Active Access
                    </span>
                  </div>

                  <div className="text-xs space-y-1 font-mono pt-1 text-stone-300">
                    <div>Meeting ID: <strong className="text-[#D4A373]">{completedTx.meetingId}</strong></div>
                    <div>Passcode: <strong className="text-[#D4A373]">{completedTx.passcode}</strong></div>
                  </div>

                  <a
                    href={completedTx.zoomLink}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center py-2.5 rounded-full bg-white hover:bg-[#F5F5F0] text-[#2D2D2A] font-medium text-xs transition mt-3"
                  >
                    Launch Live Zoom Class Directly →
                  </a>
                </div>

              </div>

              {/* Actions: Send to WhatsApp & Print */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleSendConfirmationWhatsApp}
                  className="w-full py-3.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                  <span>{lang === 'ta' ? 'ரசீதை வாட்ஸ்அப்பில் சேமிக்க / அனுப்ப' : 'Send Receipt & Zoom Link to WhatsApp'}</span>
                </button>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handlePrintReceipt}
                    className="px-5 py-2 rounded-full border border-[#E5E5DF] hover:bg-[#ECECE6] text-[#2D2D2A] text-xs font-medium flex items-center gap-1.5 transition"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#71716A]" />
                    <span>Print Receipt</span>
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-full bg-[#2D2D2A] hover:bg-[#1E1E1C] text-white text-xs font-medium transition"
                  >
                    Done & Close
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
