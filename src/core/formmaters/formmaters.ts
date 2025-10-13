export default abstract class Formmaters {
  /**
   * Capitalizes the first letter of a string
   * @param str - The string to capitalize
   * @returns The string with the first letter capitalized
   */
  static capitalize(str: string): string {
    if (!str || typeof str !== 'string') {
      return str;
    }

    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  /**
   * Capitalizes the first letter of each word in a string
   * @param str - The string to capitalize
   * @returns The string with the first letter of each word capitalized
   */
  static capitalizeWords(str: string): string {
    if (!str || typeof str !== 'string') {
      return str;
    }

    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  /**
   * Capitalizes only the first letter of the string, keeping the rest as is
   * @param str - The string to capitalize
   * @returns The string with only the first letter capitalized
   */
  static capitalizeFirst(str: string): string {
    if (!str || typeof str !== 'string') {
      return str;
    }

    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}
