"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
// Property decorator: validates that a property is never empty/null/undefined.
function Required(target, propertyKey) {
    const storage = Symbol(`__${propertyKey}`);
    Object.defineProperty(target, propertyKey, {
        get() {
            return this[storage];
        },
        set(value) {
            const isEmpty = value === undefined ||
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
//# sourceMappingURL=required.js.map