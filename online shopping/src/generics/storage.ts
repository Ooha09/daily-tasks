
export class Storage<T> {

    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
        console.log("Item added to storage successfully.");
    }

    public getItem(index: number): T {

        if (index < 0 || index >= this.items.length) {
            throw new Error("Invalid storage index.");
        }

        return this.items[index];
    }

    public getAllItems(): T[] {
        return [...this.items];
    }
}
