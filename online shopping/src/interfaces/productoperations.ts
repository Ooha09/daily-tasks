
import { Product } from "../models/product";

export interface ProductOperations {
    addProduct(product: Product): void;

    updateProduct(productId: number, newPrice: number): void;

    deleteProduct(productId: number): void;
}
