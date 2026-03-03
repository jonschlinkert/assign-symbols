/**
 * Assigns own symbol enumerable properties from source objects to a target object.
 *
 * @param target - The target object to assign symbols to.
 * @param sources - Source objects containing symbols to assign.
 * @returns The target object with symbols assigned.
 */
export function assignSymbols<T extends object>(target: T, ...sources: object[]): T;
