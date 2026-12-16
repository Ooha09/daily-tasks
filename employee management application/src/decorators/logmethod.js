"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function describeArg(arg) {
    if (arg !== null && typeof arg === "object") {
        return `[object ${arg.constructor.name}]`;
    }
    return JSON.stringify(arg);
}
// Method decorator: wraps the original method with logging.
function LogMethod(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[LogMethod] Method name: ${propertyKey}`);
        console.log(`[LogMethod] Executing ${propertyKey}(${args.map(describeArg).join(", ")})`);
        const result = originalMethod.apply(this, args);
        console.log(`[LogMethod] ${propertyKey} executed successfully.`);
        return result;
    };
    return descriptor;
}
//# sourceMappingURL=logmethod.js.map