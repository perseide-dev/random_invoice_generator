export class ReceiptItem {
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;

  constructor(description: string, quantity: number, unitPrice: number) {
    this.description = description;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.totalPrice = quantity * unitPrice;
  }
}

export class Receipt {
  receiptNumber: string;
  date: Date;
  items: ReceiptItem[];
  subtotal: number;
  tax: number;
  total: number;

  constructor(receiptNumber: string, date: Date, items: ReceiptItem[], taxRate: number = 0.19) {
    this.receiptNumber = receiptNumber;
    this.date = date;
    this.items = items;
    this.subtotal = this.calculateSubtotal();
    this.tax = this.subtotal * taxRate;
    this.total = this.subtotal + this.tax;
  }

  private calculateSubtotal(): number {
    return this.items.reduce((sum, item) => sum + item.totalPrice, 0);
  }
}
