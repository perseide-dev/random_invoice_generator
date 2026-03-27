"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfGeneratorService = void 0;
const common_1 = require("@nestjs/common");
const PDFDocument = require('pdfkit');
let PdfGeneratorService = class PdfGeneratorService {
    async generateReceiptPdf(receipt) {
        return new Promise((resolve, reject) => {
            try {
                const doc = new PDFDocument({ margin: 50 });
                const buffers = [];
                doc.on('data', buffers.push.bind(buffers));
                doc.on('end', () => {
                    const pdfBuffer = Buffer.concat(buffers);
                    resolve(pdfBuffer);
                });
                doc.on('error', (err) => {
                    reject(err);
                });
                doc.fontSize(20).text('CASH RECEIPT', { align: 'center' });
                doc.moveDown();
                doc.fontSize(12).text(`Receipt No: ${receipt.receiptNumber}`);
                doc.text(`Date: ${receipt.date.toLocaleString()}`);
                doc.moveDown();
                const tableTop = 200;
                doc.font('Helvetica-Bold');
                doc.text('Description', 50, tableTop);
                doc.text('Qty', 300, tableTop, { width: 50, align: 'right' });
                doc.text('Unit Price', 350, tableTop, { width: 70, align: 'right' });
                doc.text('Total', 420, tableTop, { width: 70, align: 'right' });
                doc.moveTo(50, tableTop + 15).lineTo(490, tableTop + 15).stroke();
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
            }
            catch (err) {
                reject(err);
            }
        });
    }
};
exports.PdfGeneratorService = PdfGeneratorService;
exports.PdfGeneratorService = PdfGeneratorService = __decorate([
    (0, common_1.Injectable)()
], PdfGeneratorService);
//# sourceMappingURL=pdf-generator.service.js.map