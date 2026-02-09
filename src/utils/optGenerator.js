import crypto from 'crypto';

function generateSecureOTP(length = 6) {
  const digits = '0123456789';
  let otp = '';

  const randomBytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i++) {
    otp += digits[randomBytes[i] % digits.length];
  }

  return otp;
}

function generateAlphaNumericOTP(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let otp = '';

  for (let i = 0; i < length; i++) {
    otp += chars[Math.floor(Math.random() * chars.length)];
  }

  return otp;
}

export {generateSecureOTP,generateAlphaNumericOTP};