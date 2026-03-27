"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Receipt = exports.ReceiptItem = void 0;
class ReceiptItem {
    description;
    quantity;
    unitPrice;
    totalPrice;
    constructor(description, quantity, unitPrice) {
        this.description = description;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
        this.totalPrice = quantity * unitPrice;
    }
}
exports.ReceiptItem = ReceiptItem;
class Receipt {
    receiptNumber;
    date;
    items;
    subtotal;
    tax;
    total;
    constructor(receiptNumber, date, items, taxRate = 0.19) {
        this.receiptNumber = receiptNumber;
        this.date = date;
        this.items = items;
        this.subtotal = this.calculateSubtotal();
        this.tax = this.subtotal * taxRate;
        this.total = this.subtotal + this.tax;
    }
    calculateSubtotal() {
        return this.items.reduce((sum, item) => sum + item.totalPrice, 0);
    }
}
exports.Receipt = Receipt;
//# sourceMappingURL=receipt.model.js.map