export declare class ReceiptItem {
    description: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    constructor(description: string, quantity: number, unitPrice: number);
}
export declare class Receipt {
    receiptNumber: string;
    date: Date;
    items: ReceiptItem[];
    subtotal: number;
    tax: number;
    total: number;
    constructor(receiptNumber: string, date: Date, items: ReceiptItem[], taxRate?: number);
    private calculateSubtotal;
}
