import { STUDIO_CONFIG } from '../data/yogaData';
import { YogaClass, PricingPlan } from '../types';

export function getWhatsAppUrl(customMessage: string, customPhone?: string): string {
  const phone = customPhone || STUDIO_CONFIG.whatsappNumber;
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(customMessage.trim());
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

export function openWhatsApp(message: string, customPhone?: string) {
  const url = getWhatsAppUrl(message, customPhone);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function createClassEnquiryMessage(yogaClass: YogaClass, lang: 'en' | 'ta' = 'en'): string {
  if (lang === 'ta') {
    return `வணக்கம் PranaVeda Yoga Team! 🙏

நான் "${yogaClass.tamilTitle}" (${yogaClass.title}) ஆன்லைன் யோகா வகுப்பில் சேர விரும்புகிறேன்.

📌 வகுப்பு விவரங்கள்:
• நேரம்: ${yogaClass.timeSlot}
• பயிற்றுவிப்பாளர்: ${yogaClass.instructorName}
• கட்டணம்: ₹${yogaClass.pricePerMonth}/மாதம்

எனக்கு இலவச அறிமுக வகுப்பு (Free Trial Class) மற்றும் அடுத்த பேட்ச் (Batch) தொடங்கும் தேதி பற்றிய விவரங்களை அனுப்ப முடியுமா?

நன்றி!`;
  }

  return `Namaste PranaVeda Yoga Team! 🙏

I would like to enquire about the "${yogaClass.title}" online batch.

📌 Class Details:
• Batch Timing: ${yogaClass.timeSlot}
• Instructor: ${yogaClass.instructorName}
• Fee: ₹${yogaClass.pricePerMonth}/month

Could you please share the Free Trial Class Zoom link and upcoming batch schedule?

Thank you!`;
}

export function createPlanEnquiryMessage(plan: PricingPlan, lang: 'en' | 'ta' = 'en'): string {
  if (lang === 'ta') {
    return `வணக்கம் PranaVeda Yoga! 🙏

நான் "${plan.tamilName}" (${plan.name} - ₹${plan.price}) திட்டத்தில் சேர விரும்புகிறேன். 

இதற்கான பதிவு முறை மற்றும் பேட்ச் நேர விவரங்களை தெரிவிக்கவும்.

நன்றி!`;
  }

  return `Namaste PranaVeda Yoga Team! 🙏

I am interested in enrolling in the "${plan.name}" (₹${plan.price}) package.

Could you please assist me with the registration process and available live batch slots?

Thank you!`;
}

export function createTrialEnquiryMessage(details: {
  name: string;
  phone: string;
  className: string;
  preferredTime: string;
  healthConcern?: string;
}, lang: 'en' | 'ta' = 'en'): string {
  if (lang === 'ta') {
    return `வணக்கம் PranaVeda! 🙏 நான் இலவச அறிமுக வகுப்பிற்கு பதிவு செய்ய விரும்புகிறேன்.

👤 பெயர்: ${details.name}
📱 போன்: ${details.phone}
🧘 விருப்ப வகுப்பு: ${details.className}
⏰ விருப்ப நேரம்: ${details.preferredTime}
${details.healthConcern ? `🩺 உடல்நல குறிப்பு: ${details.healthConcern}` : ''}

தயவுசெய்து நேரடி Zoom மீட்டிங் லிங்க் அனுப்பவும். நன்றி!`;
  }

  return `Namaste PranaVeda Yoga! 🙏 I would like to book my FREE Live Trial Yoga Class.

👤 Name: ${details.name}
📱 Phone: ${details.phone}
🧘 Preferred Class: ${details.className}
⏰ Preferred Timing: ${details.preferredTime}
${details.healthConcern ? `🩺 Health Concern / Goals: ${details.healthConcern}` : ''}

Please send me the Live Zoom invite and batch access. Thank you!`;
}

export function createPaymentConfirmationMessage(tx: {
  transactionId: string;
  bookingId: string;
  studentName: string;
  planName: string;
  amount: number;
  batchTiming: string;
}): string {
  return `Namaste PranaVeda Team! 🙏

I have completed the payment for my online yoga class registration. Here are my booking details:

🔖 Booking ID: ${tx.bookingId}
🆔 Txn Reference ID: ${tx.transactionId}
👤 Student Name: ${tx.studentName}
📦 Selected Plan / Batch: ${tx.planName}
⏰ Batch Time: ${tx.batchTiming}
💰 Amount Paid: ₹${tx.amount}

Kindly verify and add me to the official VIP WhatsApp Batch Group & share the Live Zoom link. Thank you!`;
}
