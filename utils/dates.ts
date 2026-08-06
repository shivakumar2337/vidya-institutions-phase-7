/**
 * Format a JavaScript Date into a readable string.
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-IN");
}

/**
 * Format date and time.
 */
export function formatDateTime(date: Date): string {
  return date.toLocaleString("en-IN");
}

/**
 * Convert string to Date for Prisma.
 */
export function toDate(
  value?: string | null
): Date | null {

  if (!value) return null;

  return new Date(value);

}