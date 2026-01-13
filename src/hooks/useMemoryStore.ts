import { useRef } from 'react';

/**
 * Hook to manage the secret memory storage of typed numbers
 * This hook stores numbers silently without affecting the calculator display
 */
export const useMemoryStore = () => {
  const memoryRef = useRef<string[]>([]);

  /**
   * Add a number to memory
   * @param number - The number to store
   */
  const storeNumber = (number: string) => {
    // Don't store empty strings or just "0"
    if (number && number !== '0') {
      memoryRef.current.push(number);
    }
  };

  /**
   * Get all stored numbers
   * @returns Array of stored number strings
   */
  const getStoredNumbers = (): string[] => {
    return memoryRef.current;
  };

  /**
   * Get formatted string for notification (comma-separated)
   * @returns Comma-separated string of numbers
   */
  const getFormattedMemory = (): string => {
    return memoryRef.current.join(', ');
  };

  /**
   * Clear all stored numbers from memory
   */
  const clearMemory = () => {
    memoryRef.current = [];
  };

  /**
   * Check if memory has any numbers
   * @returns true if memory contains numbers
   */
  const hasMemory = (): boolean => {
    return memoryRef.current.length > 0;
  };

  return {
    storeNumber,
    getStoredNumbers,
    getFormattedMemory,
    clearMemory,
    hasMemory,
  };
};
