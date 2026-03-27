import { Inject, Injectable } from '@nestjs/common';
import { Receipt, ReceiptItem } from '../../domain/models/receipt.model';
import { PdfGeneratorPort } from '../../domain/ports/pdf-generator.port';
import * as crypto from 'crypto';

@Injectable()
export class GenerateRandomReceiptUseCase {
  constructor(
    @Inject(PdfGeneratorPort)
    private readonly pdfGeneratorPort: PdfGeneratorPort,
  ) {}

  async execute(): Promise<Buffer> {
    const receipt = this.generateRandomReceipt();
    return this.pdfGeneratorPort.generateReceiptPdf(receipt);
  }

  private generateRandomReceipt(): Receipt {
    const receiptNumber = `REC-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const date = new Date();
    
    // Generate random items 1 to 5
    const numItems = Math.floor(Math.random() * 5) + 1;
    const items: ReceiptItem[] = [];
    
    const possibleDescriptions = [
      'Wireless Mouse', 'Mechanical Keyboard', 'Monitor 24"', 'HDMI Cable 2m',
      'USB-C Hub', 'Webcam 1080p', 'Ergonomic Chair', 'Desk Lamp', 'Notebook',
      'Pens (Pack of 10)'
    ];

    for (let i = 0; i < numItems; i++) {
      const description = possibleDescriptions[Math.floor(Math.random() * possibleDescriptions.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      const unitPrice = Math.floor(Math.random() * 100) + 10; // 10 to 109
      items.push(new ReceiptItem(description, quantity, unitPrice));
    }

    // 19% Tax Rate is default
    return new Receipt(receiptNumber, date, items);
  }
}
