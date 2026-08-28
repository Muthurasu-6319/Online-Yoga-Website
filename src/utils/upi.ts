import { STUDIO_CONFIG } from '../data/yogaData';

export interface UpiPaymentDetails {
  upiId?: string;
  merchantName?: string;
  amount: number;
  transactionNote: string;
  transactionRef?: string;
}

export function generateUpiLink(details: UpiPaymentDetails): string {
  const upiId = details.upiId || STUDIO_CONFIG.upiId;
  const name = encodeURIComponent(details.merchantName || STUDIO_CONFIG.upiMerchantName);
  const note = encodeURIComponent(details.transactionNote || 'Yoga Class Enrollment');
  const amount = details.amount.toFixed(2);
  const tr = details.transactionRef ? `&tr=${encodeURIComponent(details.transactionRef)}` : '';

  return `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&tn=${note}&cu=INR${tr}`;
}

export function generateUpiQrUrl(details: UpiPaymentDetails): string {
  const upiUrl = generateUpiLink(details);
  // Using reliable, clean public QR generator service
  return `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=12&data=${encodeURIComponent(upiUrl)}`;
}

export function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  } else {
    // Fallback
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return Promise.resolve(true);
    } catch {
      document.body.removeChild(textArea);
      return Promise.resolve(false);
    }
  }
}
