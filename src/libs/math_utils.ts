export class MathUtils {
  static add(a: number, b: number): number {
    return a + b;
  }
  static substract(a: number, b: number): number {
    return a - b;
  }
  static multiply(a: number, b: number): number {
    return a * b;
  }
  static divide(a: number, b: number): number {
    if (b === 0) return 0;
    return a / b;
  }
}
