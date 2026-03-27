"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageGeneratorService = void 0;
const common_1 = require("@nestjs/common");
const canvas_1 = require("canvas");
let ImageGeneratorService = class ImageGeneratorService {
    async generateReceiptImage(receipt) {
        const width = 600;
        const height = 400 + (receipt.items.length * 30);
        const canvas = (0, canvas_1.createCanvas)(width, height);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('CASH RECEIPT', width / 2, 50);
        ctx.font = '16px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`Receipt No: ${receipt.receiptNumber}`, 50, 100);
        ctx.fillText(`Date: ${receipt.date.toLocaleString()}`, 50, 130);
        const tableTop = 180;
        ctx.font = 'bold 16px Arial';
        ctx.fillText('Description', 50, tableTop);
        ctx.textAlign = 'right';
        ctx.fillText('Qty', 350, tableTop);
        ctx.fillText('Price', 450, tableTop);
        ctx.fillText('Total', 550, tableTop);
        ctx.beginPath();
        ctx.moveTo(50, tableTop + 10);
        ctx.lineTo(550, tableTop + 10);
        ctx.stroke();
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
};
exports.ImageGeneratorService = ImageGeneratorService;
exports.ImageGeneratorService = ImageGeneratorService = __decorate([
    (0, common_1.Injectable)()
], ImageGeneratorService);
//# sourceMappingURL=image-generator.service.js.map