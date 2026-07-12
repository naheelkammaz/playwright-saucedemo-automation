/**
 * helpers.ts
 * Utility functions for generating random dynamic values.
 * Used across UI and API tests to avoid hardcoded data.
 */

/**
 * Generates a random alphanumeric string of the given length.
 * @param length - Number of characters (default: 8)
 */
export function randomString(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join('');
}

/**
 * Generates a random email address with a unique suffix.
 * @param domain - Email domain (default: 'test.com')
 */
export function randomEmail(domain: string = 'test.com'): string {
  return `testuser_${randomString(6).toLowerCase()}@${domain}`;
}

/**
 * Generates a random customer name in "Firstname Lastname" format.
 */
export function randomCustomerName(): string {
  const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Edward', 'Fatima', 'George', 'Hana'];
  const lastNames  = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];
  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last  = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${first} ${last}`;
}
