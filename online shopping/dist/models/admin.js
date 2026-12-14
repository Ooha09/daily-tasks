"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const user_1 = require("./user");
class Admin extends user_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.products = [];
    }
    displayRole() {
        console.log(this.name + " is an Admin.");
    }
    // Add product
    addProduct(product) {
        this.products.push(product);
        console.log(product.getProductName() + " added successfully.");
    }
    // Update product
    updateProduct(productId, newPrice) {
        const product = this.products.find(item => item.getProductId() === productId);
        if (product) {
            product.setPrice(newPrice);
            console.log("Product updated successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    // Delete product
    deleteProduct(productId) {
        const index = this.products.findIndex(item => item.getProductId() === productId);
        if (index !== -1) {
            const deletedProduct = this.products.splice(index, 1);
            console.log(deletedProduct[0].getProductName() +
                " deleted successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    // View all products
    viewProducts() {
        return [...this.products];
    }
}
exports.Admin = Admin;
