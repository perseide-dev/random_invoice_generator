import { Inject, Injectable } from '@nestjs/common';
import { Receipt, ReceiptItem } from '../../domain/models/receipt.model';
import { ImageGeneratorPort } from '../../domain/ports/image-generator.port';
import * as crypto from 'crypto';

@Injectable()
export class GenerateRandomReceiptImageUseCase {
  constructor(
    @Inject(ImageGeneratorPort)
    private readonly imageGeneratorPort: ImageGeneratorPort,
  ) {}

  async execute(): Promise<Buffer> {
    const receipt = this.generateRandomReceipt();
    return this.imageGeneratorPort.generateReceiptImage(receipt);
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
      const unitPrice = Math.floor(Math.random() * 100) + 10;
      items.push(new ReceiptItem(description, quantity, unitPrice));
    }

    return new Receipt(receiptNumber, date, items);
  }
}
