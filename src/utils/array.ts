export function countOccurrences<T>(array: T[], target: T): number {
  return array.reduce((count, item) => (item === target ? count + 1 : count), 0);
}
