
export namespace ShoppingUtils {

    // Calculate discount
    export function calculateDiscount(
        amount: number,
        discountPercentage: number
    ): number {

        return (amount * discountPercentage) / 100;
    }

    // Calculate total
    export function calculateTotal(
        price: number,
        quantity: number
    ): number {

        return price * quantity;
    }

    // Generate order ID
    export function generateOrderId(): string {

        return "ORD" + Math.floor(
            1000 + Math.random() * 9000
        );
    }
}
