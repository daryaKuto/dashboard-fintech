import jwt from 'jsonwebtoken';

export function isTokenValid(tokenStr: string) {
  try {
    const decoded = jwt.decode(tokenStr);
    if (!decoded || typeof decoded === 'string') return false;
    return decoded.exp && Date.now() >= decoded.exp * 1000;
  } catch (error) {
    return false;
  }
}

export function generatePassword(length: number = 12) {
  const charset =
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@!$%^&*()-_+=<>?/{}[]';
  const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
  const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '#@!$%^&*()-_+=<>?/{}[]';

  let password = '';

  // Ensure at least one of each type is included
  password += lowercaseChars[Math.floor(Math.random() * lowercaseChars.length)];
  password += uppercaseChars[Math.floor(Math.random() * uppercaseChars.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  // Fill the rest of the password with random characters from the charset
  for (let i = 4; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }

  // Shuffle the password to mix characters randomly
  password = password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');

  return password;
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
