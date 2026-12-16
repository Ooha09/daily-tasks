"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
// Class decorator: runs once, when the class is defined (decorated).
function LogClass(constructor) {
    console.log(`[LogClass] Class decorated successfully.`);
    console.log(`[LogClass] Class name: ${constructor.name}`);
}
exports.default = LogClass;
//# sourceMappingURL=logclass.js.map