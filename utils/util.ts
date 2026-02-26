/**
 * Generates a random email address using timestamp
 * @returns {string} Random email in format: user{timestamp}@test.com
 */
export function generateRandomEmail(): string {
  const timestamp = Date.now();
  return `user${timestamp}@test.com`;
}

/**
 * Generates a random password with specified requirements
 * @param {number} length - Password length
 * @returns {string} Random password with uppercase, lowercase, numbers, and special chars
 */
export function generateRandomPassword(length: number): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

/**
 * Generates a random first name from a predefined list
 * @returns {string} Random first name
 */
export function generateRandomFirstName(): string {
  const firstNames = ["Julian", "Juan", "Miguel", "Franco", "David", "Ema"];
  const randomIndex = Math.floor(Math.random() * firstNames.length);
  return firstNames[randomIndex];
}

/**
 * Generates a random last name from a predefined list
 * @returns {string} Random last name
 */
export function generateRandomLastName(): string {
  const lastNames = [
    "Schirmer",
    "Perez",
    "Gomez",
    "Quinteros",
    "Lopez",
    "Martinez",
  ];
  const randomIndex = Math.floor(Math.random() * lastNames.length);
  return lastNames[randomIndex];
}

/**
 * UserData interface for complete user registration information
 */
export interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

/**
 * Generates complete random user data for registration
 * @returns {UserData} Object containing all user registration fields
 */
export function generateRandomUserData(): UserData {
  return {
    firstName: generateRandomFirstName(),
    lastName: generateRandomLastName(),
    email: generateRandomEmail(),
    password: generateRandomPassword(12),
  };
}

/**
 * Parses a currency string (e.g. "$123.45") and returns the numeric value as a float
 * @param {string} currencyString - The currency string to parse
 * @returns {number} The numeric value extracted from the currency string
 */
export function parseCurrency(currencyString: string): number {
  const numericString = currencyString.replace(/[^0-9.]/g, "");
  return parseFloat(numericString);
}
