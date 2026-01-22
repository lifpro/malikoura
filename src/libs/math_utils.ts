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
    // if (b === 0) throw new Error("Division par zéro");
    // return a / b;
    try {
      return a / b;
    } catch (err) {
      console.error("OUPS, une erreur est survenue " + err);
    } finally {
      console.log("Fin de la division");
    }
  }
}
