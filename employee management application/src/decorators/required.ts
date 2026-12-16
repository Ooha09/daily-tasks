// Property decorator: validates that a property is never empty/null/undefined.
export function Required(target: object, propertyKey: string): void {
  const storage = Symbol(`__${propertyKey}`);

  Object.defineProperty(target, propertyKey, {
    get(this: Record<symbol, unknown>): unknown {
      return this[storage];
    },
    set(this: Record<symbol, unknown>, value: unknown): void {
      const isEmpty =
        value === undefined ||
        value === null ||
        (typeof value === "string" && value.trim() === "");

      if (isEmpty) {
        throw new Error(`Validation Error: '${propertyKey}' is required and cannot be empty.`);
      }
      this[storage] = value;
    },
    enumerable: true,
    configurable: true
  });
}