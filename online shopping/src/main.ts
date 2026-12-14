
import { Admin } from "./models/admin";
import { Customer } from "./models/customer";
import { Product } from "./models/product";
import { Storage } from "./generics/storage";
import { ShoppingUtils } from "./utils/shoppingutils";

// Order interface
interface Order {
    orderId: string;
    customerName: string;
    productName: string;
    quantity: number;
    totalAmount: number;
}

// Creating generic storage
const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

console.log("======================================");
console.log("     ONLINE SHOPPING MANAGEMENT");
console.log("======================================");

// Creating Admin
console.log("\n----- ADMIN DETAILS -----");

const admin = new Admin(
    101,
    "Praneeth",
    "admin@gmail.com"
);

admin.login();
admin.displayRole();

// Creating Customer
console.log("\n----- CUSTOMER DETAILS -----");

const customer = new Customer(
    201,
    "Rahul",
    "rahul@gmail.com"
);

customer.login();
customer.displayRole();
customer.showCustomerType();

// Adding products
console.log("\n----- ADDING PRODUCTS -----");

const product1 = new Product(1, "Laptop", 50000);
const product2 = new Product(2, "Mobile", 20000);
const product3 = new Product(3, "Headphones", 2000);

admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);

// Updating product
console.log("\n----- UPDATING PRODUCT -----");

admin.updateProduct(2, 18000);

// Deleting product
console.log("\n----- DELETING PRODUCT -----");

admin.deleteProduct(3);

// Display available products
console.log("\n----- AVAILABLE PRODUCTS -----");

const availableProducts = admin.viewProducts();

availableProducts.forEach(product => {
    product.displayProduct();
});

// Store products
console.log("\n----- PRODUCT STORAGE -----");

availableProducts.forEach(product => {
    productStorage.addItem(product);
});

// Store customer
console.log("\n----- CUSTOMER STORAGE -----");

customerStorage.addItem(customer);

// Customer orders - Method Overloading
console.log("\n----- CUSTOMER ORDERS -----");

customer.placeOrder("Laptop");

customer.placeOrder("Mobile", 2);

customer.placeOrder("Laptop", 1, "SAVE10");

// Calculate order amount
console.log("\n----- ORDER CALCULATION -----");

const price = product1.getPrice();
const quantity = 2;

const total = ShoppingUtils.calculateTotal(
    price,
    quantity
);

const discount = ShoppingUtils.calculateDiscount(
    total,
    10
);

const finalAmount = total - discount;

console.log("Product: " + product1.getProductName());
console.log("Price: Rs." + price);
console.log("Quantity: " + quantity);
console.log("Total Amount: Rs." + total);
console.log("Discount (10%): Rs." + discount);
console.log("Final Amount: Rs." + finalAmount);

// Generate and store order
console.log("\n----- ORDER STORAGE -----");

const order: Order = {
    orderId: ShoppingUtils.generateOrderId(),
    customerName: customer.name,
    productName: product1.getProductName(),
    quantity: quantity,
    totalAmount: finalAmount
};

orderStorage.addItem(order);

// Display stored products
console.log("\n----- STORED PRODUCTS -----");

productStorage.getAllItems().forEach(item => {
    item.displayProduct();
});

// Display stored customers
console.log("\n----- STORED CUSTOMERS -----");

customerStorage.getAllItems().forEach(item => {
    console.log(item.name + " - " + item.email);
});

// Display stored orders
console.log("\n----- STORED ORDERS -----");

orderStorage.getAllItems().forEach(item => {
    console.log("Order ID: " + item.orderId);
    console.log("Customer: " + item.customerName);
    console.log("Product: " + item.productName);
    console.log("Quantity: " + item.quantity);
    console.log("Total Amount: Rs." + item.totalAmount);
});

console.log("\n======================================");
console.log(" APPLICATION EXECUTED SUCCESSFULLY");
console.log("======================================");
