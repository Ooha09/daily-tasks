"use strict";
// Class decorator: runs when the class is defined.
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = void 0;
const LogClass = (constructor) => {
    console.log("[LogClass] Class decorated successfully.");
    console.log(`[LogClass] Class name: ${constructor.name}`);
};
exports.LogClass = LogClass;
exports.default = exports.LogClass;
