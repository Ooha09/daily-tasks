function describeArg(arg: unknown): string {
  if (arg !== null && typeof arg === "object") {
    return `[object ${(arg as object).constructor.name}]`;
  }
  return JSON.stringify(arg);
}

// Method decorator: wraps the original method with logging.
export function LogMethod(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    console.log(`[LogMethod] Method name: ${propertyKey}`);
    console.log(`[LogMethod] Executing ${propertyKey}(${args.map(describeArg).join(", ")})`);
    const result = originalMethod.apply(this, args);
    console.log(`[LogMethod] ${propertyKey} executed successfully.`);
    return result;
  };

  return descriptor;
}