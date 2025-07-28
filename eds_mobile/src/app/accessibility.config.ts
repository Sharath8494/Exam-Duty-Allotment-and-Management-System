/**
 * Accessibility Configuration for EDS Mobile App
 * 
 * This file contains accessibility utilities and configurations
 * to ensure the app meets WCAG 2.1 AA standards.
 */

export class AccessibilityConfig {
  
  /**
   * Announces text to screen readers
   * @param message - The message to announce
   * @param priority - The priority level (polite or assertive)
   */
  static announceToScreenReader(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.setAttribute('class', 'sr-only');
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    // Remove the announcement after it's been read
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }

  /**
   * Sets focus to an element with proper error handling
   * @param elementId - The ID of the element to focus
   * @param delay - Optional delay before focusing (in ms)
   */
  static setFocus(elementId: string, delay: number = 0): void {
    setTimeout(() => {
      const element = document.getElementById(elementId);
      if (element && typeof element.focus === 'function') {
        element.focus();
      }
    }, delay);
  }

  /**
   * Adds keyboard navigation support to clickable elements
   * @param element - The element to add keyboard support to
   * @param callback - The callback function to execute
   */
  static addKeyboardSupport(element: HTMLElement, callback: () => void): void {
    element.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        callback();
      }
    });
  }

  /**
   * Validates form accessibility
   * @param formElement - The form element to validate
   * @returns Array of accessibility issues found
   */
  static validateFormAccessibility(formElement: HTMLFormElement): string[] {
    const issues: string[] = [];
    const inputs = formElement.querySelectorAll('input, select, textarea');
    
    inputs.forEach((input: Element) => {
      const inputElement = input as HTMLInputElement;
      
      // Check for labels
      const hasLabel = inputElement.labels && inputElement.labels.length > 0;
      const hasAriaLabel = inputElement.hasAttribute('aria-label');
      const hasAriaLabelledBy = inputElement.hasAttribute('aria-labelledby');
      
      if (!hasLabel && !hasAriaLabel && !hasAriaLabelledBy) {
        issues.push(`Input element missing accessible label: ${inputElement.name || inputElement.id || 'unknown'}`);
      }
      
      // Check for required field indicators
      if (inputElement.required && !inputElement.hasAttribute('aria-required')) {
        issues.push(`Required field missing aria-required attribute: ${inputElement.name || inputElement.id || 'unknown'}`);
      }
    });
    
    return issues;
  }

  /**
   * Color contrast utilities
   */
  static colorContrast = {
    /**
     * Calculates the contrast ratio between two colors
     * @param color1 - First color in hex format
     * @param color2 - Second color in hex format
     * @returns Contrast ratio
     */
    calculateRatio(color1: string, color2: string): number {
      const luminance1 = this.getLuminance(color1);
      const luminance2 = this.getLuminance(color2);
      
      const brightest = Math.max(luminance1, luminance2);
      const darkest = Math.min(luminance1, luminance2);
      
      return (brightest + 0.05) / (darkest + 0.05);
    },

    /**
     * Gets the relative luminance of a color
     * @param hex - Color in hex format
     * @returns Relative luminance value
     */
    getLuminance(hex: string): number {
      const rgb = this.hexToRgb(hex);
      if (!rgb) return 0;
      
      const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    },

    /**
     * Converts hex color to RGB
     * @param hex - Color in hex format
     * @returns RGB object or null if invalid
     */
    hexToRgb(hex: string): { r: number; g: number; b: number } | null {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : null;
    },

    /**
     * Checks if color combination meets WCAG AA standards
     * @param foreground - Foreground color in hex
     * @param background - Background color in hex
     * @param isLargeText - Whether the text is considered large (18pt+ or 14pt+ bold)
     * @returns Whether the combination meets standards
     */
    meetsWCAGAA(foreground: string, background: string, isLargeText: boolean = false): boolean {
      const ratio = this.calculateRatio(foreground, background);
      return isLargeText ? ratio >= 3 : ratio >= 4.5;
    }
  };

  /**
   * Screen reader utilities
   */
  static screenReader = {
    /**
     * Hides content from screen readers
     * @param element - Element to hide
     */
    hide(element: HTMLElement): void {
      element.setAttribute('aria-hidden', 'true');
    },

    /**
     * Shows content to screen readers
     * @param element - Element to show
     */
    show(element: HTMLElement): void {
      element.removeAttribute('aria-hidden');
    },

    /**
     * Creates screen reader only text
     * @param text - Text for screen readers
     * @returns HTMLElement with screen reader only text
     */
    createSROnlyText(text: string): HTMLElement {
      const element = document.createElement('span');
      element.className = 'sr-only';
      element.textContent = text;
      return element;
    }
  };
}
