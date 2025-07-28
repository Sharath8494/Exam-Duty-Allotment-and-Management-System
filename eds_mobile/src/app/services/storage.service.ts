import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private isNative = false; // Will be true when we add Capacitor later

  constructor() {}

  /**
   * Set a value in storage
   * @param key - The key to store the value under
   * @param value - The value to store (will be JSON stringified)
   */
  async set(key: string, value: any): Promise<void> {
    const stringValue = JSON.stringify(value);

    // For now, always use localStorage (will add Capacitor support later)
    try {
      localStorage.setItem(key, stringValue);
    } catch (error) {
      console.error('Error storing data in localStorage:', error);
      // Fallback to sessionStorage if localStorage fails
      sessionStorage.setItem(key, stringValue);
    }
  }

  /**
   * Get a value from storage
   * @param key - The key to retrieve the value for
   * @returns The parsed value or null if not found
   */
  async get(key: string): Promise<any> {
    let value: string | null = null;

    // For now, always use localStorage (will add Capacitor support later)
    try {
      value = localStorage.getItem(key);
    } catch (error) {
      console.error('Error retrieving data from localStorage:', error);
      // Fallback to sessionStorage if localStorage fails
      value = sessionStorage.getItem(key);
    }

    if (value === null) {
      return null;
    }

    try {
      return JSON.parse(value);
    } catch (error) {
      console.error('Error parsing stored value:', error);
      return value; // Return as string if JSON parsing fails
    }
  }

  /**
   * Remove a value from storage
   * @param key - The key to remove
   */
  async remove(key: string): Promise<void> {
    // For now, always use localStorage (will add Capacitor support later)
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing data from localStorage:', error);
      // Fallback to sessionStorage if localStorage fails
      sessionStorage.removeItem(key);
    }
  }

  /**
   * Clear all stored data
   */
  async clear(): Promise<void> {
    // For now, always use localStorage (will add Capacitor support later)
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      // Fallback to sessionStorage if localStorage fails
      sessionStorage.clear();
    }
  }

  /**
   * Get all keys from storage
   * @returns Array of all keys
   */
  async keys(): Promise<string[]> {
    // For now, always use localStorage (will add Capacitor support later)
    try {
      return Object.keys(localStorage);
    } catch (error) {
      console.error('Error getting keys from localStorage:', error);
      // Fallback to sessionStorage if localStorage fails
      return Object.keys(sessionStorage);
    }
  }

  /**
   * Check if running on native platform
   * @returns boolean indicating if running natively
   */
  isNativePlatform(): boolean {
    return this.isNative;
  }

  /**
   * Get storage info (for debugging)
   * @returns Object with storage information
   */
  async getStorageInfo(): Promise<{
    platform: string;
    isNative: boolean;
    availableKeys: string[];
  }> {
    const keys = await this.keys();
    return {
      platform: 'web', // Will be dynamic when we add Capacitor
      isNative: this.isNative,
      availableKeys: keys
    };
  }
}
