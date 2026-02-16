/**
 * Phone number utilities for normalization and formatting
 */

export class PhoneUtil {
  /**
   * Normalize a phone number to E.164 format (+1XXXXXXXXXX)
   * Supports:
   * - 10-digit US numbers → +1XXXXXXXXXX
   * - 11-digit numbers starting with 1 → +1XXXXXXXXXX
   * - Already formatted E.164 numbers → unchanged
   */
  static normalize(rawPhone: string): string | null {
    const trimmed = rawPhone.trim();
    const digits = trimmed.replace(/\D/g, "");

    // 10-digit US number
    if (digits.length === 10) {
      return `+1${digits}`;
    }

    // 11-digit number starting with 1
    if (digits.length === 11 && digits.startsWith("1")) {
      return `+${digits}`;
    }

    // Already in E.164 format
    if (/^\+\d{10,15}$/.test(trimmed)) {
      return trimmed;
    }

    return null;
  }

  /**
   * Format a phone number for display
   * +12025551234 → (202) 555-1234
   */
  static format(phone: string): string {
    const digits = phone.replace(/\D/g, "");

    if (digits.length === 11 && digits.startsWith("1")) {
      const area = digits.slice(1, 4);
      const prefix = digits.slice(4, 7);
      const line = digits.slice(7);
      return `(${area}) ${prefix}-${line}`;
    }

    return phone;
  }

  /**
   * Validate E.164 phone number format
   */
  static isValid(phone: string): boolean {
    return /^\+\d{10,15}$/.test(phone);
  }

  /**
   * Extract country code from E.164 number
   */
  static getCountryCode(phone: string): string | null {
    const match = phone.match(/^\+(\d{1,3})/);
    return match ? match[1] : null;
  }
}
