/**
 * Date Force Logic for Magic Calculator
 *
 * This utility handles the "magic" feature that displays today's date
 * when 4 or more multiplication operations are used in a calculation.
 */

/**
 * Check if the date should be forced based on multiplication count
 * @param multiplicationCount - Number of × operations in current calculation
 * @param threshold - Minimum number of multiplications needed (default: 4)
 * @returns true if date should be forced
 */
export function shouldForceDate(multiplicationCount: number, threshold: number = 4): boolean {
  return multiplicationCount >= threshold;
}

/**
 * Get today's date formatted as DDMMYYYY
 * @returns Date string in DDMMYYYY format (e.g., "13012026" for January 13, 2026)
 */
export function getTodaysDateFormatted(): string {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = String(today.getFullYear());

  return `${day}${month}${year}`;
}

/**
 * Get the result to display - either the forced value or the actual calculation
 * @param actualResult - The real calculation result
 * @param multiplicationCount - Number of × operations
 * @param forceMode - Mode: 'date' or 'custom'
 * @param customNumber - Custom number to force (if mode is 'custom')
 * @param threshold - Minimum multiplications needed to trigger force
 * @returns Either the forced value or actual result as a string
 */
export function getDisplayResult(
  actualResult: number | string,
  multiplicationCount: number,
  forceMode: 'date' | 'custom' = 'date',
  customNumber: string = '',
  threshold: number = 4
): string {
  if (shouldForceDate(multiplicationCount, threshold)) {
    if (forceMode === 'custom' && customNumber) {
      return customNumber;
    }
    return getTodaysDateFormatted();
  }

  return String(actualResult);
}
