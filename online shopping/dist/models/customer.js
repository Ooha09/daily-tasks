"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const user_1 = require("./user");
class Customer extends user_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.customerType = "Regular Customer";
    }
    displayRole() {
        console.log(this.name + " is a Customer.");
    }
    // Method implementation
    placeOrder(productName, quantity = 1, couponCode) {
        console.log("\n----- ORDER DETAILS -----");
        console.log("Customer: " + this.name);
        console.log("Product: " + productName);
        console.log("Quantity: " + quantity);
        if (couponCode) {
            console.log("Coupon Code: " + couponCode);
        }
        console.log("Order placed successfully!");
    }
    showCustomerType() {
        console.log("Customer Type: " + this.customerType);
    }
}
exports.Customer = Customer;
