import { Injectable } from '@nestjs/common';
import { ImageGeneratorPort } from '../../domain/ports/image-generator.port';
import { Receipt } from '../../domain/models/receipt.model';
import { createCanvas } from 'canvas';

@Injectable()
export class ImageGeneratorService implements ImageGeneratorPort {
  async generateReceiptImage(receipt: Receipt): Promise<Buffer> {
    const width = 600;
    const height = 400 + (receipt.items.length * 30);
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#000000';
    
    // Header
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('CASH RECEIPT', width / 2, 50);

    ctx.font = '16px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Receipt No: ${receipt.receiptNumber}`, 50, 100);
    ctx.fillText(`Date: ${receipt.date.toLocaleString()}`, 50, 130);

    // Table Header
    const tableTop = 180;
    ctx.font = 'bold 16px Arial';
    ctx.fillText('Description', 50, tableTop);
    
    ctx.textAlign = 'right';
    ctx.fillText('Qty', 350, tableTop);
    ctx.fillText('Price', 450, tableTop);
    ctx.fillText('Total', 550, tableTop);

    // Separator
    ctx.beginPath();
    ctx.moveTo(50, tableTop + 10);
    ctx.lineTo(550, tableTop + 10);
    ctx.stroke();

    // Items
    ctx.font = '16px Arial';
    let y = tableTop + 40;
    for (const item of receipt.items) {
      ctx.textAlign = 'left';
      ctx.fillText(item.description.substring(0, 30), 50, y);
      
      ctx.textAlign = 'right';
      ctx.fillText(item.quantity.toString(), 350, y);
      ctx.fillText(`$${item.unitPrice.toFixed(2)}`, 450, y);
      ctx.fillText(`$${item.totalPrice.toFixed(2)}`, 550, y);
      
      y += 30;
    }

    ctx.beginPath();
    ctx.moveTo(50, y);
    ctx.lineTo(550, y);
    ctx.stroke();
    y += 30;

    // Totals
    ctx.textAlign = 'right';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('Subtotal:', 450, y);
    ctx.font = '16px Arial';
    ctx.fillText(`$${receipt.subtotal.toFixed(2)}`, 550, y);
    y += 30;

    ctx.font = 'bold 16px Arial';
    ctx.fillText('Tax (19%):', 450, y);
    ctx.font = '16px Arial';
    ctx.fillText(`$${receipt.tax.toFixed(2)}`, 550, y);
    y += 30;

    ctx.beginPath();
    ctx.moveTo(350, y - 15);
    ctx.lineTo(550, y - 15);
    ctx.stroke();

    ctx.font = 'bold 20px Arial';
    ctx.fillText('Total:', 450, y);
    ctx.fillText(`$${receipt.total.toFixed(2)}`, 550, y);

    return canvas.toBuffer('image/jpeg', { quality: 0.9 });
  }
}
