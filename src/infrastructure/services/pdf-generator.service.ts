import { Injectable } from '@nestjs/common';
import { PdfGeneratorPort } from '../../domain/ports/pdf-generator.port';
import { Receipt } from '../../domain/models/receipt.model';
const PDFDocument = require('pdfkit');

@Injectable()
export class PdfGeneratorService implements PdfGeneratorPort {
  async generateReceiptPdf(receipt: Receipt): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({ margin: 50 });
        const buffers: Buffer[] = [];

        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);
          resolve(pdfBuffer);
        });
        doc.on('error', (err) => {
          reject(err);
        });

        // Header
        doc.fontSize(20).text('CASH RECEIPT', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Receipt No: ${receipt.receiptNumber}`);
        doc.text(`Date: ${receipt.date.toLocaleString()}`);
        doc.moveDown();

        // Items Table Header
        const tableTop = 200;
        doc.font('Helvetica-Bold');
        doc.text('Description', 50, tableTop);
        doc.text('Qty', 300, tableTop, { width: 50, align: 'right' });
        doc.text('Unit Price', 350, tableTop, { width: 70, align: 'right' });
        doc.text('Total', 420, tableTop, { width: 70, align: 'right' });
        
        doc.moveTo(50, tableTop + 15).lineTo(490, tableTop + 15).stroke();

        // Items
        doc.font('Helvetica');
        let y = tableTop + 25;
        receipt.items.forEach(item => {
          doc.text(item.description.substring(0, 30), 50, y);
          doc.text(item.quantity.toString(), 300, y, { width: 50, align: 'right' });
          doc.text(`$${item.unitPrice.toFixed(2)}`, 350, y, { width: 70, align: 'right' });
          doc.text(`$${item.totalPrice.toFixed(2)}`, 420, y, { width: 70, align: 'right' });
          y += 20;
        });

        doc.moveTo(50, y).lineTo(490, y).stroke();
        y += 10;

        // Totals
        doc.font('Helvetica-Bold');
        doc.text('Subtotal:', 350, y, { width: 70, align: 'right' });
        doc.font('Helvetica');
        doc.text(`$${receipt.subtotal.toFixed(2)}`, 420, y, { width: 70, align: 'right' });
        y += 20;

        doc.font('Helvetica-Bold');
        doc.text('Tax (19%):', 350, y, { width: 70, align: 'right' });
        doc.font('Helvetica');
        doc.text(`$${receipt.tax.toFixed(2)}`, 420, y, { width: 70, align: 'right' });
        y += 20;

        doc.moveTo(350, y).lineTo(490, y).stroke();
        y += 10;

        doc.font('Helvetica-Bold').fontSize(14);
        doc.text('Total:', 350, y, { width: 70, align: 'right' });
        doc.text(`$${receipt.total.toFixed(2)}`, 420, y, { width: 70, align: 'right' });

        doc.end();
      } catch (err) {
        reject(err);
      }
    });
  }
}
