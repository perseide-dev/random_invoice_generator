"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReceiptController = void 0;
const common_1 = require("@nestjs/common");
const generate_random_receipt_use_case_1 = require("../../application/use-cases/generate-random-receipt.use-case");
const generate_random_receipt_image_use_case_1 = require("../../application/use-cases/generate-random-receipt-image.use-case");
const api_key_guard_1 = require("../guards/api-key.guard");
let ReceiptController = class ReceiptController {
    generateReceiptUseCase;
    generateReceiptImageUseCase;
    constructor(generateReceiptUseCase, generateReceiptImageUseCase) {
        this.generateReceiptUseCase = generateReceiptUseCase;
        this.generateReceiptImageUseCase = generateReceiptImageUseCase;
    }
    async getRandomReceipt(res) {
        try {
            const pdfBuffer = await this.generateReceiptUseCase.execute();
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment; filename="receipt.pdf"',
                'Content-Length': pdfBuffer.length,
            });
            res.end(pdfBuffer);
        }
        catch (error) {
            res.status(500).json({ message: 'Error generating receipt', error: error.message });
        }
    }
    async getRandomReceiptImage(res) {
        try {
            const jpgBuffer = await this.generateReceiptImageUseCase.execute();
            res.set({
                'Content-Type': 'image/jpeg',
                'Content-Disposition': 'attachment; filename="receipt.jpg"',
                'Content-Length': jpgBuffer.length,
            });
            res.end(jpgBuffer);
        }
        catch (error) {
            res.status(500).json({ message: 'Error generating receipt image', error: error.message });
        }
    }
};
exports.ReceiptController = ReceiptController;
__decorate([
    (0, common_1.Get)('random'),
    (0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ReceiptController.prototype, "getRandomReceipt", null);
__decorate([
    (0, common_1.Get)('random/image'),
    (0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ReceiptController.prototype, "getRandomReceiptImage", null);
exports.ReceiptController = ReceiptController = __decorate([
    (0, common_1.Controller)('receipts'),
    __metadata("design:paramtypes", [generate_random_receipt_use_case_1.GenerateRandomReceiptUseCase,
        generate_random_receipt_image_use_case_1.GenerateRandomReceiptImageUseCase])
], ReceiptController);
//# sourceMappingURL=receipt.controller.js.map