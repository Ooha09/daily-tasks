
import { User } from "./user";
import { Product } from "./product";
import { ProductOperations } from "../interfaces/productoperations";

export class Admin extends User implements ProductOperations {

    private products: Product[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(this.name + " is an Admin.");
    }

    // Add product
    public addProduct(product: Product): void {
        this.products.push(product);

        console.log(
            product.getProductName() + " added successfully."
        );
    }

    // Update product
    public updateProduct(productId: number, newPrice: number): void {

        const product = this.products.find(
            item => item.getProductId() === productId
        );

        if (product) {
            product.setPrice(newPrice);
            console.log("Product updated successfully.");
        } else {
            console.log("Product not found.");
        }
    }

    // Delete product
    public deleteProduct(productId: number): void {

        const index = this.products.findIndex(
            item => item.getProductId() === productId
        );

        if (index !== -1) {
            const deletedProduct = this.products.splice(index, 1);

            console.log(
                deletedProduct[0].getProductName() +
                " deleted successfully."
            );
        } else {
            console.log("Product not found.");
        }
    }

    // View all products
    public viewProducts(): Product[] {
        return [...this.products];
    }
}
