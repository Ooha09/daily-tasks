"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    // Calculate discount
    function calculateDiscount(amount, discountPercentage) {
        return (amount * discountPercentage) / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    // Calculate total
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    // Generate order ID
    function generateOrderId() {
        return "ORD" + Math.floor(1000 + Math.random() * 9000);
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
