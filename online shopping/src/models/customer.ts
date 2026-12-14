
import { User } from "./user";

export class Customer extends User {

    protected customerType: string = "Regular Customer";

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(this.name + " is a Customer.");
    }

    // Method overloading
    public placeOrder(productName: string): void;

    public placeOrder(productName: string, quantity: number): void;

    public placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    // Method implementation
    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        console.log("\n----- ORDER DETAILS -----");

        console.log("Customer: " + this.name);
        console.log("Product: " + productName);
        console.log("Quantity: " + quantity);

        if (couponCode) {
            console.log("Coupon Code: " + couponCode);
        }

        console.log("Order placed successfully!");
    }

    public showCustomerType(): void {
        console.log("Customer Type: " + this.customerType);
    }
}
